"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getInMemoryAccessToken, setInMemoryAccessToken, subscribeToAccessToken } from "@/lib/accessTokenStore";
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";

import type { AuthContextValue } from "@/types/auth.types";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const { userData, isAuthenticated, isAuthInitialized, isAuthRestoreFailed } = useSelector(
    (state: RootState) => state.user
  );
  const updateAccessToken = useCallback((token: string | null) => setInMemoryAccessToken(token), []);
  const clearAccessToken = useCallback(() => updateAccessToken(null), [updateAccessToken]);

  useEffect(() => {
    setAccessToken(getInMemoryAccessToken());
    return subscribeToAccessToken(setAccessToken);
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    accessToken: userData?.accessToken ?? (userData ? accessToken : null),
    sessionId: userData?.sessionId ?? null,
    userData,
    isAuthenticated,
    isAuthInitialized,
    isAuthRestoreFailed,
    setAccessToken: updateAccessToken,
    clearAccessToken,
  }), [
    accessToken,
    clearAccessToken,
    isAuthenticated,
    isAuthInitialized,
    isAuthRestoreFailed,
    updateAccessToken,
    userData,
  ]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
