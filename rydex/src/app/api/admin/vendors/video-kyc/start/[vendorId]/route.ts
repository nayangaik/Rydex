import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import crypto from "crypto";
import { withAuth } from "@/lib/apiRoute";

export const PATCH = withAuth(async (_req, { role, params }) => {
  if (role !== "ADMIN") return NextResponse.json({ message: "Admin access required" }, { status: 403 });
  try {
    const { vendorId } = params;
    
    const user = await prisma.user.findUnique({ where: { id: vendorId } });
    if (!user) {
      return NextResponse.json({ message: "Vendor not found" }, { status: 404 });
    }

    // Generate a unique room ID for the video call
    const roomId = crypto.randomUUID();

    await prisma.user.update({
      where: { id: vendorId },
      data: { videoKycStatus: "in_progress", videoKycRoomId: roomId }
    });

    return NextResponse.json({ roomId });
  } catch (error: any) {
    console.error("PATCH /api/admin/vendors/video-kyc/start/[vendorId] error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
});
