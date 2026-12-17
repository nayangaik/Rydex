import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { withAuth } from "@/lib/apiRoute";

export const POST = withAuth(async (_req, { role, params }) => {
  if (role !== "admin") return NextResponse.json({ message: "Admin access required" }, { status: 403 });

  try {
    const partner = await prisma.user.findUnique({
      where: { id: params.id },
      select: {
        role: true,
        vendorStatus: true,
        vendorOnboardingStep: true,
        videoKycStatus: true,
        isVendorBlocked: true,
        ownedVehicle: { select: { status: true } },
        partnerDocs: { select: { status: true } },
        partnerBank: { select: { status: true } },
      },
    });
    if (!partner || !["vendor", "partner"].includes(partner.role)) {
      return NextResponse.json({ message: "Partner application not found" }, { status: 404 });
    }

    const pendingChecks = [
      partner.vendorStatus === "approved" ? null : "partner application",
      partner.videoKycStatus === "approved" ? null : "video KYC",
      partner.ownedVehicle?.status === "approved" ? null : "vehicle and pricing review",
      partner.partnerDocs?.status === "approved" ? null : "identity and vehicle documents",
      partner.partnerBank?.status === "verified" ? null : "bank verification",
    ].filter(Boolean);
    if (pendingChecks.length) {
      return NextResponse.json({ message: `Complete ${pendingChecks.join(", ")} before authorization.` }, { status: 409 });
    }
    if (partner.isVendorBlocked) {
      return NextResponse.json({ message: "Remove the partner account block before authorization." }, { status: 409 });
    }

    await prisma.user.update({
      where: { id: params.id },
      data: { role: "partner", vendorApprovedAt: new Date(), vendorOnboardingStep: Math.max(partner.vendorOnboardingStep, 8) },
    });
    return NextResponse.json({ message: "Partner authorized" });
  } catch (error) {
    console.error("POST /api/admin/vendors/[id]/authorize error:", error);
    return NextResponse.json({ message: "Could not authorize partner" }, { status: 500 });
  }
});
