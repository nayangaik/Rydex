"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  XCircle,
  Car,
  FileText,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import api from "@/lib/api";
import { normalizeApiError } from "@/lib/apiError";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

/* ================= PAGE ================= */

export default function AdminVendorReviewPage() {
  const { id } = useParams();
  const router = useRouter();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showApprove, setShowApprove] = useState(false);
  const [showReject, setShowReject] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");

  const canAuthorize = Boolean(
    data?.vendorStatus === "approved" &&
    data?.videoKycStatus === "approved" &&
    data?.vehicle?.status === "approved" &&
    data?.documents?.status === "approved" &&
    data?.bank?.status === "verified" &&
    !data?.isVendorBlocked
  );

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get(`/api/admin/vendors/${id}`, { errorHandling: "local" });
        setData(res.data.vendor);
      } catch (err: unknown) {
        const msg = normalizeApiError(err).message;
        setError(msg);
        console.error("Failed to load vendor:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const approveVendor = async () => {
    try {
      setActionLoading(true);
      setActionError("");
      await api.post(`/api/admin/vendors/${id}/approve`, undefined, { errorHandling: "local" });
      router.push("/admin/dashboard");
    } catch (err: any) {
      setActionError(normalizeApiError(err).message);
    } finally {
      setActionLoading(false);
      setShowApprove(false);
    }
  };

  const rejectVendor = async () => {
    if (!rejectReason.trim()) return;
    try {
      setActionLoading(true);
      await api.post(`/api/admin/vendors/${id}/reject`, {
        reason: rejectReason,
      }, { errorHandling: "local" });
      router.push("/admin/dashboard");
    } catch (err) {
      setActionError(normalizeApiError(err).message);
    } finally {
      setActionLoading(false);
      setShowReject(false);
    }
  };

  const authorizePartner = async () => {
    try {
      setActionLoading(true);
      setActionError("");
      await api.post(`/api/admin/vendors/${id}/authorize`, undefined, { errorHandling: "local" });
      setData((current: any) => ({ ...current, vendorApprovedAt: new Date().toISOString() }));
    } catch (err: any) {
      setActionError(normalizeApiError(err).message);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen grid place-items-center text-gray-500">
        Loading vendor review…
      </div>
    );

  if (!data)
    return (
      <div className="min-h-screen grid place-items-center text-center px-4">
        <div>
          <p className="text-4xl mb-3">🔍</p>
          <p className="font-bold text-gray-800 text-lg mb-1">Vendor not found</p>
          <p className="text-sm text-gray-400 mb-6">
            {error ?? "No vendor exists with this ID."}
          </p>
          <button
            onClick={() => router.push("/admin/dashboard")}
            className="px-5 py-2.5 rounded-xl bg-black text-white text-sm font-semibold"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/70 border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-gray-100 transition"
          >
            <ArrowLeft size={18} />
          </button>

          <div className="flex-1">
            <p className="font-semibold text-lg">{data.name}</p>
            <p className="text-xs text-gray-500">{data.email}</p>
          </div>

          <StatusBadge status={data.vendorApprovedAt ? "authorized" : data.vendorStatus === "approved" ? "in_review" : data.vendorStatus} />
        </div>
      </header>

      {/* ================= MAIN ================= */}
      <main className="max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-3 gap-10">

        {/* LEFT SIDE */}
        <div className="lg:col-span-2 space-y-8">

          <AnimatedCard title="Vehicle Details" icon={<Car size={18} />}>
            <InfoRow label="Vehicle Type" value={data.vehicle?.type} />
            <InfoRow label="Registration Number" value={data.vehicle?.number} />
            <InfoRow label="Model" value={data.vehicle?.model} />
            <InfoRow label="Vehicle review" value={data.vehicle?.status} />
            <InfoRow label="Base fare" value={data.vehicle ? `₹${data.vehicle.baseFare}` : undefined} />
            <InfoRow label="Price per km" value={data.vehicle ? `₹${data.vehicle.pricePerKM}` : undefined} />
            <InfoRow label="Waiting charge" value={data.vehicle ? `₹${data.vehicle.waitingCharge}` : undefined} />
          </AnimatedCard>

          <AnimatedCard title="Documents" icon={<FileText size={18} />}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <DocPreview label="Aadhaar" url={data.documents?.aadhaarUrl} />
              <DocPreview label="License" url={data.documents?.licenseUrl} />
              <DocPreview label="RC" url={data.documents?.rcUrl} />
            </div>
          </AnimatedCard>

        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-8">

          <AnimatedCard title="Bank Details" icon={<Landmark size={18} />}>
            <InfoRow label="Account Holder" value={data.bank?.accountHolderName} />
            <InfoRow label="IFSC Code" value={data.bank?.ifsc} />
            <InfoRow label="UPI ID" value={data.bank?.upi || "—"} />
            <InfoRow label="Account ending" value={data.bank?.accountLast4 ? `•••• ${data.bank.accountLast4}` : undefined} />
            <InfoRow label="Bank review" value={data.bank?.status} />
          </AnimatedCard>

          <AnimatedCard title="Authorization checks" icon={<ShieldCheck size={18} />}>
            <ReviewCheck label="Partner application accepted" passed={data.vendorStatus === "approved"} />
            <ReviewCheck label="Identity and vehicle documents reviewed" passed={data.documents?.status === "approved"} />
            <ReviewCheck label="Bank details verified" passed={data.bank?.status === "verified"} />
            <ReviewCheck label="Video KYC approved" passed={data.videoKycStatus === "approved"} />
            <ReviewCheck label="Vehicle and pricing approved" passed={data.vehicle?.status === "approved"} />
            {data.videoKycRejectionReason && <p className="rounded-xl bg-red-50 p-3 text-xs text-red-700">KYC note: {data.videoKycRejectionReason}</p>}
            {data.isVendorBlocked && <p className="rounded-xl bg-red-50 p-3 text-xs text-red-700">This account is blocked. Remove the block before authorizing.</p>}
            {actionError && <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs font-medium text-red-700">{actionError}</p>}
            {data.vendorApprovedAt ? (
              <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-bold text-emerald-800">Partner authorized</p>
            ) : (
              <button onClick={authorizePartner} disabled={!canAuthorize || actionLoading} className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40">
                {actionLoading ? "Authorizing…" : "Mark partner authorized"}
              </button>
            )}
          </AnimatedCard>

          {data.vendorStatus === "pending" && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[32px] p-8 shadow-xl space-y-6"
            >
              <div className="flex items-center gap-2 font-semibold">
                <ShieldCheck size={18} />
                Admin Decision
              </div>

              <p className="text-sm text-gray-500">
                Review the submitted vehicle, identity documents and payout details. Video KYC and vehicle pricing are separate required checks before final authorization.
              </p>
              {actionError && <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs font-medium text-red-700">{actionError}</p>}

              <div className="flex flex-col gap-4">
                <button
                  onClick={() => setShowApprove(true)}
                  className="py-3 rounded-2xl bg-gradient-to-r from-black to-gray-800 text-white font-semibold hover:opacity-90 transition"
                >
                Accept partner request
                </button>

                <button
                  onClick={() => setShowReject(true)}
                  className="py-3 rounded-2xl border font-semibold hover:bg-gray-100 transition"
                >
                  Reject Vendor
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* APPROVE MODAL */}
      <ConfirmModal
        open={showApprove}
        title="Accept partner request?"
        description="Accept the submitted application and document review. Video KYC and vehicle pricing still need approval before final authorization."
        confirmText="Accept request"
        loading={actionLoading}
        onClose={() => setShowApprove(false)}
        onConfirm={approveVendor}
      />

      {/* REJECT MODAL */}
      <RejectModal
        open={showReject}
        reason={rejectReason}
        setReason={setRejectReason}
        loading={actionLoading}
        onClose={() => setShowReject(false)}
        onConfirm={rejectVendor}
      />
    </div>
  );
}

/* ================= REUSABLE UI ================= */

function AnimatedCard({ title, icon, children }: any) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-[32px] p-8 shadow-xl space-y-6"
    >
      <div className="flex items-center gap-2 font-semibold">
        {icon}
        {title}
      </div>
      {children}
    </motion.div>
  );
}

function ReviewCheck({ label, passed }: { label: string; passed: boolean }) {
  return <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3 text-sm last:border-0 last:pb-0">
    <span className="text-gray-600">{label}</span>
    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${passed ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{passed ? "Approved" : "Pending"}</span>
  </div>;
}

function DocPreview({ label, url }: any) {
  const isImage = url?.match(/\.(jpg|jpeg|png|webp)$/i);
  const isPdf = url?.endsWith(".pdf");

  return (
    <div className="bg-gray-50 rounded-2xl border overflow-hidden shadow-sm">
      <div className="px-4 py-2 border-b text-sm font-semibold">
        {label}
      </div>

      <div className="h-52 flex items-center justify-center bg-white">
        {!url && <span className="text-xs text-gray-400">Not uploaded</span>}

        {isImage && (
          <img src={url} className="w-full h-full object-cover" />
        )}

        {isPdf && <iframe src={url} className="w-full h-full" />}
      </div>

      {url && (
        <a
          href={url}
          target="_blank"
          className="block text-center text-xs py-2 font-medium hover:bg-gray-100"
        >
          Open full document
        </a>
      )}
    </div>
  );
}

function ConfirmModal({ open, title, description, confirmText, loading, onClose, onConfirm }: any) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="bg-white rounded-3xl p-6 w-full max-w-sm"
          >
            <h2 className="text-lg font-bold">{title}</h2>
            <p className="text-sm text-gray-500 mt-2">{description}</p>

            <div className="flex gap-3 mt-6">
              <button onClick={onClose} className="flex-1 py-2 rounded-xl border">
                Cancel
              </button>
              <button
                onClick={onConfirm}
                disabled={loading}
                className="flex-1 py-2 rounded-xl bg-black text-white"
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function RejectModal({ open, reason, setReason, loading, onClose, onConfirm }: any) {
  return (
    <ConfirmModal
      open={open}
      title="Reject Vendor"
      description={
        <textarea
          placeholder="Enter rejection reason (required)"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="w-full mt-3 border rounded-xl p-3 text-sm"
        />
      }
      confirmText="Reject"
      loading={loading}
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
}

function InfoRow({ label, value }: any) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-500">{label}</span>
      <span className="font-semibold">{value || "—"}</span>
    </div>
  );
}

function StatusBadge({ status }: any) {
  if (status === "authorized")
    return <Badge text="Authorized" icon={<ShieldCheck size={14} />} className="bg-green-100 text-green-700" />;
  if (status === "in_review")
    return <Badge text="In review" icon={<Clock size={14} />} className="bg-blue-100 text-blue-700" />;
  if (status === "approved")
    return <Badge text="Approved" icon={<CheckCircle size={14} />} className="bg-green-100 text-green-700" />;
  if (status === "rejected")
    return <Badge text="Rejected" icon={<XCircle size={14} />} className="bg-red-100 text-red-700" />;
  return <Badge text="Pending" icon={<Clock size={14} />} className="bg-yellow-100 text-yellow-700" />;
}

function Badge({ text, icon, className }: any) {
  return (
    <span className={`px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-2 ${className}`}>
      {icon}
      {text}
    </span>
  );
}
