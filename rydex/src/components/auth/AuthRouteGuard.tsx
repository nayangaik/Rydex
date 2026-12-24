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
  const { isAuthenticated, isAuthInitialized, userData } = useAuth();
  const publicRoute = isPublicRoute(pathname);
  const hasRequiredRole = hasRouteRole(pathname, userData?.role);

  useEffect(() => {
    if (publicRoute || !isAuthInitialized) return;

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
    isAuthenticated,
    publicRoute,
    router,
    userData?.role,
  ]);

  if (publicRoute) return children;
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
