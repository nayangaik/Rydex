import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import type { AuthRouteContext, ProtectedHandler, UserRole } from "@/types/auth.types";

export type { AuthRouteContext, ProtectedHandler };

const USER_ROLES = new Set<UserRole>(["RIDER", "VENDOR", "ADMIN"]);

/**
 * A Higher-Order Function to wrap protected API routes.
 * Automatically checks for a valid session and passes the `userId` directly to the handler.
 */
export function withAuth(handler: ProtectedHandler) {
  return async (
    req: NextRequest,
    { params }: { params: Promise<Record<string, string>> }
  ) => {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const role = session.user.role;
    if (!role) {
      return NextResponse.json({ error: "User role is unavailable" }, { status: 403 });
    }
    if (!USER_ROLES.has(role)) {
      return NextResponse.json({ error: "User role is invalid" }, { status: 403 });
    }

    // Resolve params if it's a promise (Next.js 15+ dynamic routes often have promised params)
    const resolvedParams = await params;

    const context: AuthRouteContext = {
      params: resolvedParams,
      userId: session.user.id,
      role,
    };

    return handler(req, context);
  };
}
