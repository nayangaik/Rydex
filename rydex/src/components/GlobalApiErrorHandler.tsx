"use client";

import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { useToast } from "@/contexts/ToastContext";
import { useAuth } from "@/contexts/AuthContext";
import { clearUserData } from "@/redux/userSlice";
import type { AppDispatch } from "@/redux/store";
import { subscribeToGlobalApiErrors } from "@/lib/api";
import type { ApiError } from "@/lib/apiError";

const DEDUPE_WINDOW_MS = 2500;

function isExpiredSession(error: ApiError) {
  return (
    error.status === 401 ||
    error.code === "REFRESH_TOKEN_MISSING" ||
    error.code === "ACCESS_TOKEN_EXPIRED"
  );
}

export default function GlobalApiErrorHandler() {
  const { toast } = useToast();
  const { clearAccessToken } = useAuth();
  const dispatch = useDispatch<AppDispatch>();
  const recentErrors = useRef(new Map<string, number>());

  useEffect(() => {
    const unsubscribe = subscribeToGlobalApiErrors((error: ApiError) => {
      const now = Date.now();
      const key = isExpiredSession(error)
        ? "session-expired"
        : `${error.kind}:${error.status ?? ""}:${error.code ?? ""}:${error.message}`;
      const previousAt = recentErrors.current.get(key);
      if (previousAt !== undefined && now - previousAt < DEDUPE_WINDOW_MS) {
        return;
      }
      recentErrors.current.set(key, now);
      for (const [recentKey, timestamp] of recentErrors.current) {
        if (now - timestamp >= DEDUPE_WINDOW_MS) {
          recentErrors.current.delete(recentKey);
        }
      }

      if (isExpiredSession(error)) {
        clearAccessToken();
        dispatch(clearUserData());
        toast.error("Your session has expired. Please sign in again.");
      } else if (error.kind === "forbidden") {
        toast.error("You don’t have permission to do that.");
      } else {
        toast.error(error.message);
      }
    });

    return () => {
      if (typeof unsubscribe === "function") {
        unsubscribe();
      }
    };
  }, [clearAccessToken, dispatch, toast]);

  return null;
}
