"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import type { UserRole } from "@/types/auth.types";

function isPublicRoute(pathname: string) {
  return pathname === "/" || pathname === "/auth" || pathname.startsWith("/auth/");
}

function hasRouteRole(pathname: string, role: UserRole | undefined) {
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return role === "ADMIN";
  }

  if (pathname === "/partner" || pathname.startsWith("/partner/")) {
    if (pathname === "/partner/onboard" || pathname.startsWith("/partner/onboard/")) {
      return true;
    }
    return role === "VENDOR";
  }

  if (pathname === "/video-kyc" || pathname.startsWith("/video-kyc/")) {
    return role === "ADMIN" || role === "VENDOR";
  }

  return true;
}

function roleHome(role: UserRole | undefined) {
  if (role === "ADMIN") return "/admin/dashboard";
  if (role === "VENDOR") return "/partner";
  return "/";
}

export default function AuthRouteGuard({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    isAuthenticated,
    isAuthInitialized,
    isAuthRestoreFailed,
    userData,
  } = useAuth();
  const publicRoute = isPublicRoute(pathname);
  const hasRequiredRole = hasRouteRole(pathname, userData?.role);

  useEffect(() => {
    if (publicRoute || !isAuthInitialized || isAuthRestoreFailed) return;

    if (!isAuthenticated) {
      router.replace("/");
      return;
    }

    if (!hasRequiredRole) {
      router.replace(roleHome(userData?.role));
    }
  }, [
    hasRequiredRole,
    isAuthInitialized,
    isAuthRestoreFailed,
    isAuthenticated,
    publicRoute,
    router,
    userData?.role,
  ]);

  if (publicRoute) return children;
  if (isAuthRestoreFailed) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center">
        <p role="status">We couldn’t verify your session. Please try again.</p>
        <button
          type="button"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }
  if (!isAuthInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center" role="status">
        Checking your session...
      </div>
    );
  }
  if (!isAuthenticated || !hasRequiredRole) return null;

  return children;
}
