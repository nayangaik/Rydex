import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { getInMemoryAccessToken, setInMemoryAccessToken } from "@/lib/accessTokenStore";

const DEVICE_ID_KEY = "rydex.deviceId";

export function getDeviceId(): string | null {
  if (typeof window === "undefined") return null;

  let deviceId = window.localStorage.getItem(DEVICE_ID_KEY);
  if (!deviceId) {
    deviceId = window.crypto.randomUUID();
    window.localStorage.setItem(DEVICE_ID_KEY, deviceId);
  }
  return deviceId;
}

// Use the gateway for all Axios requests, including components that import the
// Axios singleton directly. Relative fetch() calls remain Next.js BFF routes.
axios.defaults.baseURL = process.env.NEXT_PUBLIC_GATEWAY || "http://localhost:5000";
axios.defaults.withCredentials = true;
const api = axios;

type RetriableRequest = InternalAxiosRequestConfig & { _retriedAfterRefresh?: boolean };
type RefreshErrorResponse = { code?: string; message?: string };

export class RefreshTokenMissingError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RefreshTokenMissingError";
  }
}

let refreshRequest: Promise<string | null> | null = null;

export function refreshAccessToken(): Promise<string | null> {

  if (!refreshRequest) {
    refreshRequest = api.post<{ accessToken?: string }>("/api/auth/refresh", {})
      .then(({ data }) => {
        if (!data.accessToken) throw new Error("Refresh response did not include an access token.");
        setInMemoryAccessToken(data.accessToken);
        return data.accessToken;
      })
      .catch((error: unknown) => {
        setInMemoryAccessToken(null);
        if (axios.isAxiosError<RefreshErrorResponse>(error)) {
          const response = error.response?.data;
          if (response?.code === "REFRESH_TOKEN_MISSING") {
            throw new RefreshTokenMissingError(
              response.message ?? "Please sign in again."
            );
          }
        }
        if (!axios.isAxiosError(error) || error.response?.status !== 401) {
          console.error("Refresh-token request failed.", {
            status: axios.isAxiosError(error) ? error.response?.status : undefined,
            message: error instanceof Error ? error.message : "Unknown error",
          });
        }
        return null;
      })
      .finally(() => { refreshRequest = null; });
  }
  return refreshRequest;
}

api.interceptors.request.use(async (config) => {

  const deviceId = getDeviceId();
  if (deviceId) config.headers.set("x-device-id", deviceId);
  let accessToken = getInMemoryAccessToken();
  const isAuthRequest = (config.url || "").includes("/api/auth/");
  if (!accessToken && !isAuthRequest) {
    try {
      accessToken = await refreshAccessToken();
    } catch (error) {
      if (!(error instanceof RefreshTokenMissingError)) throw error;
    }
  }
  if (accessToken) config.headers.set("Authorization", `Bearer ${accessToken}`);
  return config;
});

api.interceptors.response.use((response) => response, async (error: AxiosError) => {

  const original = error.config as RetriableRequest | undefined;
  const status = error.response?.status;
  const requestUrl = original?.url || "";
  const isAuthFlowRequest = /\/api\/auth\/(register|signin|verify-otp|resend-otp|refresh|login|forgot-password|verify-password-reset-otp|reset-password)(?:\?|$)/.test(requestUrl);
  const errorCode = (error.response?.data as { code?: string } | undefined)?.code;

  if (status !== 401 || errorCode !== "ACCESS_TOKEN_EXPIRED" || !original || original._retriedAfterRefresh || isAuthFlowRequest || !original.headers.get("Authorization")) {
    return Promise.reject(error);
  }

  original._retriedAfterRefresh = true;
  const nextAccessToken = await refreshAccessToken();
  if (!nextAccessToken) return Promise.reject(error);
  original.headers.set("Authorization", `Bearer ${nextAccessToken}`);
  return api(original);
});

export default api;
