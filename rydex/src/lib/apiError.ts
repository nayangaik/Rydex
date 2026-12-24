import axios from "axios";

export type ApiErrorKind =
  | "auth"
  | "validation"
  | "forbidden"
  | "rate-limit"
  | "server"
  | "network"
  | "cancelled"
  | "unknown";

export interface ApiError {
  kind: ApiErrorKind;
  message: string;
  status?: number;
  code?: string;
  data?: unknown;
  retryable?: boolean;
}

type ErrorResponse = {
  code?: unknown;
  message?: unknown;
};

const SAFE_FALLBACKS: Record<ApiErrorKind, string> = {
  auth: "Your sign-in session has expired. Please sign in again.",
  validation: "Please check the information and try again.",
  forbidden: "You don’t have permission to do that.",
  "rate-limit": "Too many attempts. Please wait a moment and try again.",
  server: "The service is temporarily unavailable. Please try again.",
  network: "Unable to connect. Check your connection and try again.",
  cancelled: "Request cancelled.",
  unknown: "Something went wrong. Please try again.",
};

function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === "object" &&
    value !== null &&
    "kind" in value &&
    "message" in value
  );
}

function safeBackendMessage(
  message: unknown,
  kind: ApiErrorKind
): string {
  if (
    typeof message !== "string" ||
    message.length === 0 ||
    message.length > 240 ||
    /[\r\n]/.test(message) ||
    /<[^>]*>|(?:Error|Exception):|at\s+\S+\s+\(/i.test(message) ||
    /\b(?:stack trace|sql|database|traceback|internal server)\b/i.test(message)
  ) {
    return SAFE_FALLBACKS[kind];
  }
  return message;
}

export function normalizeApiError(error: unknown): ApiError {
  if (isApiError(error)) return error;
  if (axios.isCancel(error)) {
    return { kind: "cancelled", message: SAFE_FALLBACKS.cancelled };
  }
  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "REFRESH_TOKEN_MISSING"
  ) {
    return {
      kind: "auth",
      message: SAFE_FALLBACKS.auth,
      code: "REFRESH_TOKEN_MISSING",
    };
  }
  if (!axios.isAxiosError<ErrorResponse>(error)) {
    return { kind: "unknown", message: SAFE_FALLBACKS.unknown };
  }

  const status = error.response?.status;
  const data = error.response?.data;
  const code =
    typeof data?.code === "string"
      ? data.code
      : typeof error.code === "string"
        ? error.code
        : undefined;

  if (status === undefined) {
    return {
      kind: "network",
      message: SAFE_FALLBACKS.network,
      code,
      retryable: true,
    };
  }

  if (status >= 500) {
    return {
      kind: "server",
      message: SAFE_FALLBACKS.server,
      status,
      code,
      data,
      retryable: true,
    };
  }

  let kind: ApiErrorKind = "unknown";
  if (status === 401) kind = "auth";
  else if (status === 403) kind = "forbidden";
  else if (status === 429) kind = "rate-limit";
  else if (status >= 400 && status < 500) kind = "validation";

  return {
    kind,
    message: safeBackendMessage(data?.message, kind),
    status,
    code,
    data,
    retryable: status === 429,
  };
}
