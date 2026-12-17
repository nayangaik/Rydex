import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { withAuth } from "@/lib/apiRoute";

export const POST = withAuth(async (_req, { role, params }) => {
  if (role !== "admin") return NextResponse.json({ message: "Admin access required" }, { status: 403 });
  try {
    const { id } = params;

    const user = await prisma.user.findUnique({
      where: { id },
      select: { vendorOnboardingStep: true, ownedVehicle: true, partnerDocs: true, partnerBank: true, role: true },
    });
    if (!user || !["vendor", "partner"].includes(user.role)) return NextResponse.json({ message: "Partner application not found" }, { status: 404 });
    if (!user.ownedVehicle || !user.partnerDocs || !user.partnerBank) {
      return NextResponse.json({ message: "The partner must submit vehicle details, documents, and bank details before review." }, { status: 409 });
    }
    const step = Math.max(user.vendorOnboardingStep || 0, 4);

    // Update User vendorStatus and step
    await prisma.user.update({
      where: { id },
      data: {
        role: "partner",
        vendorStatus: "approved",
        videoKycStatus: "pending",
        vendorOnboardingStep: step,
      }
    });

    // Update related entities
    await Promise.all([
      prisma.partnerDocs.updateMany({ where: { ownerId: id }, data: { status: "approved" } }),
      prisma.partnerBank.updateMany({ where: { ownerId: id }, data: { status: "verified" } }),
    ]);

    return NextResponse.json({ message: "Vendor approved successfully" });
  } catch (error: any) {
    console.error("POST /api/admin/vendors/[id]/approve error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
});
