import axios, {
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";
import {
  getInMemoryAccessToken,
  setInMemoryAccessToken,
} from "@/lib/accessTokenStore";

const DEVICE_ID_KEY = "rydex.deviceId";
const AUTH_PATH = "/api/auth/";
const AUTH_FLOW_REQUEST =
  /\/api\/auth\/(?:register|signin|verify-otp|resend-otp|refresh|forgot-password|verify-password-reset-otp|reset-password)(?:\?|$)/;

type RetriableRequest = InternalAxiosRequestConfig & {
  _retriedAfterRefresh?: boolean;
};
type RefreshErrorResponse = { code?: string; message?: string };

export class RefreshTokenMissingError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RefreshTokenMissingError";
  }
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

// Keep the shared Axios singleton configured for callers that import Axios directly.
axios.defaults.baseURL =
  process.env.NEXT_PUBLIC_GATEWAY || "http://localhost:5000";
axios.defaults.withCredentials = true;
const api = axios;

let refreshRequest: Promise<string | null> | null = null;

export function refreshAccessToken(): Promise<string | null> {
  if (refreshRequest) return refreshRequest;

  refreshRequest = api
    .post<{ accessToken?: string }>(`${AUTH_PATH}refresh`, {})
    .then(({ data }) => {
      if (!data.accessToken) {
        throw new Error("Refresh response did not include an access token.");
      }
      setInMemoryAccessToken(data.accessToken);
      return data.accessToken;
    })
    .catch((error: unknown) => {
      setInMemoryAccessToken(null);

      if (
        axios.isAxiosError<RefreshErrorResponse>(error) &&
        error.response?.data?.code === "REFRESH_TOKEN_MISSING"
      ) {
        throw new RefreshTokenMissingError(
          error.response?.data?.message ?? "Please sign in again."
        );
      }

      const status = axios.isAxiosError(error)
        ? error.response?.status
        : undefined;
      if (status !== 401) {
        console.error("Refresh-token request failed.", {
          status,
          message:
            error instanceof Error ? error.message : "Unknown error",
        });
      }
      return null;
    })
    .finally(() => {
      refreshRequest = null;
    });

  return refreshRequest;
}

api.interceptors.request.use(async (config) => {
  const deviceId = getDeviceId();
  if (deviceId) config.headers.set("x-device-id", deviceId);

  let accessToken = getInMemoryAccessToken();
  const isAuthRequest = (config.url || "").includes(AUTH_PATH);
  if (!accessToken && !isAuthRequest) {
    try {
      accessToken = await refreshAccessToken();
    } catch (error) {
      if (!(error instanceof RefreshTokenMissingError)) throw error;
    }
  }

  if (accessToken) {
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

    if (!canRetry || !original) return Promise.reject(error);

    original._retriedAfterRefresh = true;
    const accessToken = await refreshAccessToken();
    if (!accessToken) return Promise.reject(error);

    original.headers.set("Authorization", `Bearer ${accessToken}`);
    return api(original);
  }
);

export default api;
