"use client";

import useGetMe from "@/hooks/useGetMe";

/**
 * InitUser — renders nothing but fetches the current user profile
 * on mount (when session is authenticated) and populates Redux store.
 */
export default function InitUser() {
  useGetMe();

  return null;
}

