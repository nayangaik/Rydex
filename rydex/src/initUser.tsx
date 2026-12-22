"use client";

import { useCallback, useState } from "react";
import AuthModal from "@/components/auth/AuthModal";
import useGetMe from "@/hooks/useGetMe";

/**
 * Restores the current user profile on mount and prompts for sign-in when no
 * refresh token is available.
 */
export default function InitUser() {
  const [signInOpen, setSignInOpen] = useState(false);
  const openSignIn = useCallback(() => setSignInOpen(true), []);
  useGetMe(openSignIn);

  return (
    <AuthModal open={signInOpen} onClose={() => setSignInOpen(false)} />
  );
}

