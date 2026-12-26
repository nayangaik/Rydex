import axios, {
  type AxiosError,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";
import {
  getInMemoryAccessToken,
  setInMemoryAccessToken,
} from "@/lib/accessTokenStore";
import { normalizeApiError, type ApiError } from "@/lib/apiError";

const DEVICE_ID_KEY = "rydex.deviceId";
const AUTH_PATH = "/api/auth/";
const AUTH_FLOW_REQUEST =
  /\/api\/auth\/(?:register|signin|google|verify-otp|resend-otp|refresh|forgot-password|verify-password-reset-otp|reset-password)\/?(?:\?|$)/;
const PROTECTED_GATEWAY_PATHS = [
  "/api/auth/me",
  "/api/auth/logout",
  "/api/users",
  "/api/user/bookings",
  "/api/admin/users",
  "/api/admin/dashboard",
  "/api/admin/earnings",
  "/api/admin/bookings",
  "/api/partner",
  "/api/admin/vendors",
  "/api/admin/vehicles",
  "/api/booking",
  "/api/payment",
  "/api/chat",
  "/api/video-kyc",
  "/api/me",
];
const PUBLIC_GATEWAY_PATHS = ["/api/vehicles/nearby"];
const GATEWAY_BASE_URL =
  process.env.NEXT_PUBLIC_GATEWAY || "http://localhost:5000";

type RetriableRequest = InternalAxiosRequestConfig & {
  _retriedAfterRefresh?: boolean;
};
type RefreshErrorResponse = { code?: string };
type ConfiguredError = Error & { config?: InternalAxiosRequestConfig };

export class RefreshTokenMissingError extends Error {
  readonly code = "REFRESH_TOKEN_MISSING";

  constructor(message = "Please sign in again.") {
    super(message);
    this.name = "RefreshTokenMissingError";
  }
}

const api = axios.create({
  baseURL: GATEWAY_BASE_URL,
  withCredentials: true,
});

let refreshRequest: Promise<string | null> | null = null;
const globalErrorListeners = new Set<(error: ApiError) => void>();

export function subscribeToGlobalApiErrors(
  listener: (error: ApiError) => void
) {
  globalErrorListeners.add(listener);
  return () => globalErrorListeners.delete(listener);
}

function publishGlobalApiError(
  error: unknown,
  config?: AxiosRequestConfig
) {
  const normalized = normalizeApiError(error);
  if (normalized.kind === "cancelled") return;
  if (config?.errorHandling === "silent") return;
  if (normalized.kind === "network" || normalized.kind === "server") {
    console.error("API service request failed.", {
      kind: normalized.kind,
      status: normalized.status,
      code: normalized.code,
    });
  }
  if (config?.errorHandling === "local") return;
  globalErrorListeners.forEach((listener) => listener(normalized));
}

function getDeviceId(): string | null {
  if (typeof window === "undefined") return null;

  let deviceId = window.localStorage.getItem(DEVICE_ID_KEY);
  if (!deviceId) {
    deviceId = window.crypto.randomUUID();
    window.localStorage.setItem(DEVICE_ID_KEY, deviceId);
  }
  return deviceId;
}

function matchesGatewayRoute(route: string, pathname: string): boolean {
  return pathname === route || pathname.startsWith(`${route}/`);
}

function isProtectedGatewayPath(pathname: string) {
  return (
    PROTECTED_GATEWAY_PATHS.some((path) =>
      matchesGatewayRoute(path, pathname)
    ) &&
    !PUBLIC_GATEWAY_PATHS.some((path) =>
      matchesGatewayRoute(path, pathname)
    ) &&
    !AUTH_FLOW_REQUEST.test(pathname)
  );
}

function attachConfig(error: unknown, config: InternalAxiosRequestConfig) {
  if (error instanceof Error) {
    (error as ConfiguredError).config = config;
  }
}

function rejectWithPolicy(
  error: unknown,
  config?: InternalAxiosRequestConfig
) {
  publishGlobalApiError(error, config);
  return Promise.reject(error);
}

export function refreshAccessToken(): Promise<string | null> {
  if (refreshRequest) return refreshRequest;

  refreshRequest = api
    .post<{ accessToken?: string }>(
      `${AUTH_PATH}refresh`,
      {},
      { errorHandling: "silent" }
    )
    .then(({ data }) => {
      if (!data.accessToken) {
        throw new Error("Refresh response did not include an access token.");
      }
      setInMemoryAccessToken(data.accessToken);
      return data.accessToken;
    })
    .catch((error: unknown) => {
      const responseCode = axios.isAxiosError<RefreshErrorResponse>(error)
        ? error.response?.data?.code
        : undefined;
      const status = axios.isAxiosError(error)
        ? error.response?.status
        : undefined;
      if (
        responseCode === "REFRESH_TOKEN_MISSING" ||
        responseCode === "INVALID_REFRESH_TOKEN" ||
        status === 401
      ) {
        setInMemoryAccessToken(null);
        return null;
      }

      throw error;
    })
    .finally(() => {
      refreshRequest = null;
    });

  return refreshRequest;
}

api.interceptors.request.use(async (config) => {
  const deviceId = getDeviceId();
  if (deviceId) config.headers.set("x-device-id", deviceId);

  const baseURL = config.baseURL ?? GATEWAY_BASE_URL;
  const requestUrl = new URL(config.url ?? "", baseURL);
  const gatewayOrigin = new URL(GATEWAY_BASE_URL).origin;
  const isGatewayRequest = requestUrl.origin === gatewayOrigin;
  const isProtectedRequest =
    isGatewayRequest && isProtectedGatewayPath(requestUrl.pathname);

  let accessToken = getInMemoryAccessToken();
  const isAuthFlowRequest = AUTH_FLOW_REQUEST.test(requestUrl.pathname);
  if (!accessToken && !isAuthFlowRequest && isGatewayRequest) {
    try {
      accessToken = await refreshAccessToken();
    } catch (error) {
      attachConfig(error, config);
      throw error;
    }
  }

  if (isProtectedRequest && !accessToken) {
    const error = new RefreshTokenMissingError(
      "An access token is required for this request. Please sign in again."
    );
    attachConfig(error, config);
    throw error;
  }

  if (accessToken && isGatewayRequest) {
    config.headers.set("Authorization", `Bearer ${accessToken}`);
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetriableRequest | undefined;
    const canRetry =
      error.response?.status === 401 &&
      (error.response.data as { code?: string } | undefined)?.code ===
        "ACCESS_TOKEN_EXPIRED" &&
      original &&
      !original._retriedAfterRefresh &&
      !AUTH_FLOW_REQUEST.test(original.url || "") &&
      original.headers.get("Authorization");

    if (!canRetry || !original) {
      return rejectWithPolicy(error, original);
    }

    original._retriedAfterRefresh = true;
    let accessToken: string | null;
    try {
      accessToken = await refreshAccessToken();
    } catch (refreshError) {
      attachConfig(refreshError, original);
      return rejectWithPolicy(refreshError, original);
    }

    if (!accessToken) {
      return rejectWithPolicy(error, original);
    }

    original.headers.set("Authorization", `Bearer ${accessToken}`);
    return api(original);
  }
);

export default api;
