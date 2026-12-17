import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { withAuth } from "@/lib/apiRoute";

/* ──────────────────────────────────────────────────────────
   GET /api/admin/vendors/[id]
   Returns a vendor's full profile: user, vehicle, docs, bank.
   Auth is enforced by middleware for all /api/* routes.
────────────────────────────────────────────────────────── */
export const GET = withAuth(async (_req, { role, params }) => {
  if (role !== "admin") return NextResponse.json({ message: "Admin access required" }, { status: 403 });
  try {
    const { id } = params;

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        vendorStatus: true,
        videoKycStatus: true,
        videoKycRejectionReason: true,
        vendorApprovedAt: true,
        isVendorBlocked: true,
        ownedVehicle: true,
        partnerDocs: true,
        partnerBank: true
      }
    });

    if (!user) {
      return NextResponse.json({ message: "Vendor not found" }, { status: 404 });
    }

    const vehicle = user.ownedVehicle;
    const documents = user.partnerDocs;
    const bank = user.partnerBank;

    return NextResponse.json({
      vendor: {
        _id: user.id,
        name: user.name,
        email: user.email,
        vendorStatus: user.vendorStatus,
        videoKycStatus: user.videoKycStatus,
        videoKycRejectionReason: user.videoKycRejectionReason,
        vendorApprovedAt: user.vendorApprovedAt,
        isVendorBlocked: user.isVendorBlocked,
        vehicle: vehicle
          ? {
              type: vehicle.type,
              number: vehicle.number,
              model: vehicle.vehicleModel,
              imageUrl: vehicle.imageUrl,
              baseFare: vehicle.baseFare,
              pricePerKM: vehicle.pricePerKM,
              waitingCharge: vehicle.waitingCharge,
              status: vehicle.status,
            }
          : null,
        documents: documents
          ? {
              aadhaarUrl: documents.aadharUrl,
              licenseUrl: documents.licenseUrl,
              rcUrl: documents.rcUrl,
              status: documents.status,
              rejectionReason: documents.rejectionReason,
            }
          : null,
        bank: bank
          ? {
              accountHolderName: bank.accountHolder,
              ifsc: bank.ifsc,
              upi: bank.upi,
              accountLast4: bank.accountNumber.slice(-4),
              status: bank.status,
            }
          : null,
      },
    });
  } catch (error: any) {
    console.error("GET /api/admin/vendors/[id] error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
});
