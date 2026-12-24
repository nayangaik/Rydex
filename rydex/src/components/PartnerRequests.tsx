"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Bike,
  Car,
  Check,
  Clock3,
  Loader2,
  MapPin,
  Navigation,
  Package,
  Phone,
  RefreshCw,
  ShieldCheck,
  Truck,
  UserRound,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
import api from "@/lib/api";
import { normalizeApiError } from "@/lib/apiError";
import { getSocket } from "@/lib/socket";
import { useRouter } from "next/navigation";

interface RideRequest {
  _id: string;
  pickupAddress: string;
  dropAddress: string;
  fare: number;
  status: string;
  createdAt: string;
  userMobileNumber?: string | null;
  user?: { name?: string | null } | null;
  vehicle?: { type?: string; vehicleModel?: string; number?: string } | null;
  demo?: boolean;
}

const DEMO_REQUEST: RideRequest = {
  _id: "demo-request-preview",
  pickupAddress: "Phoenix Marketcity, Viman Nagar, Pune",
  dropAddress: "Shaniwar Wada, Pune",
  fare: 285,
  status: "requested",
  createdAt: "",
  userMobileNumber: "+91 98765 43210",
  user: { name: "Ananya Mehta" },
  vehicle: { type: "car", vehicleModel: "Maruti Swift", number: "MH 12 AB 4821" },
  demo: true,
};

export default function PartnerRequests() {
  const router = useRouter();
  const [requests, setRequests] = useState<RideRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [processingAction, setProcessingAction] = useState<"accept" | "reject" | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const fetchRequests = useCallback(async (showSpinner = false) => {
    if (showSpinner) setRefreshing(true);
    setError("");
    try {
      const response = await api.get("/api/partner/bookings/pending", {
        errorHandling: "local",
      });
      const pending = (response.data.bookings ?? []) as RideRequest[];
      setRequests((current) => {
        const realtimeRequests = current.filter((request) => !request.demo);
        const visibleRequests = pending.length
          ? pending
          : realtimeRequests.length
            ? realtimeRequests
            : [{ ...DEMO_REQUEST, createdAt: new Date().toISOString() }];
        return visibleRequests.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
      });
    } catch (requestError) {
      setError(normalizeApiError(requestError).message);
      setRequests((current) => current.length ? current : [{ ...DEMO_REQUEST, createdAt: new Date().toISOString() }]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void fetchRequests();
    const socket = getSocket();
    setIsConnected(socket.connected);

    const onConnect = () => {
      setIsConnected(true);
      void fetchRequests();
    };
    const onDisconnect = () => setIsConnected(false);
    const onConnectError = () => setIsConnected(false);
    const onNewBooking = (booking: RideRequest) => {
      if (!booking?._id || !["requested", "pending"].includes(booking.status)) return;
      setRequests((current) => {
        if (current.some((item) => item._id === booking._id)) return current;
        return [booking, ...current.filter((item) => !item.demo)].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
      });
      setNotice("A new ride request just arrived.");
      window.setTimeout(() => setNotice(""), 4500);
    };
    const onBookingUpdated = (update: { bookingId: string }) => {
      if (update?.bookingId) setRequests((current) => current.filter((ride) => ride._id !== update.bookingId));
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onConnectError);
    socket.on("new-booking", onNewBooking);
    socket.on("booking-updated", onBookingUpdated);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onConnectError);
      socket.off("new-booking", onNewBooking);
      socket.off("booking-updated", onBookingUpdated);
    };
  }, [fetchRequests]);

  const respondToRequest = async (bookingId: string, action: "accept" | "reject") => {
    setProcessingId(bookingId);
    setProcessingAction(action);
    setError("");
    try {
      const request = requests.find((ride) => ride._id === bookingId);
      if (request?.demo) {
        setRequests((current) => current.filter((ride) => ride._id !== bookingId));
        if (action === "accept") {
          router.push("/partner/active-ride?demo=accepted");
          return;
        }
        setNotice("Demo request declined. No real booking was changed.");
        window.setTimeout(() => setNotice(""), 5000);
        return;
      }
      await api.post(`/api/booking/${bookingId}/${action}`, undefined, {
        errorHandling: "local",
      });
      setRequests((current) => current.filter((ride) => ride._id !== bookingId));
      if (action === "accept") {
        router.push("/partner/active-ride");
      } else {
        setNotice("Ride request declined.");
        window.setTimeout(() => setNotice(""), 5000);
      }
    } catch (actionError) {
      const status = normalizeApiError(actionError).status;
      setError(status === 409
        ? "This request has already been handled. The list has been refreshed."
        : "Could not update this request. Please try again.");
      if (status === 409) void fetchRequests();
    } finally {
      setProcessingId(null);
      setProcessingAction(null);
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <header className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">Partner workspace</p>
        <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Ride requests</h1>
            <p className="mt-2 text-sm text-zinc-500">Review incoming trips and respond while the customer is waiting.</p>
          </div>
          <div className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-2 text-xs font-bold ${isConnected ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-amber-200 bg-amber-50 text-amber-800"}`}>
            {isConnected ? <Wifi size={14} /> : <WifiOff size={14} />}
            <span className={`h-1.5 w-1.5 rounded-full ${isConnected ? "animate-pulse bg-emerald-500" : "bg-amber-500"}`} />
            {isConnected ? "Live updates on" : "Reconnecting"}
          </div>
        </div>
      </header>

      <div className="mb-5 flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm">
        <div>
          <p className="text-sm font-bold">{requests.length} waiting {requests.length === 1 ? "request" : "requests"}</p>
          <p className="mt-0.5 text-xs text-zinc-500">New requests appear here automatically.</p>
        </div>
        <button onClick={() => void fetchRequests(true)} disabled={refreshing} className="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200 px-3 text-xs font-bold text-zinc-600 transition hover:bg-zinc-50 disabled:opacity-50">
          <RefreshCw size={13} className={refreshing ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {notice && (
        <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800" role="status">
          {notice}
        </motion.div>
      )}
      {error && (
        <div className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          <span>{error}</span>
          <button onClick={() => setError("")} aria-label="Dismiss error"><X size={16} /></button>
        </div>
      )}
      {requests.some((request) => request.demo) && (
        <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
          This is a preview request for the page. Accepting or declining it won’t create or update a booking.
        </div>
      )}

      {loading ? (
        <div className="grid min-h-64 place-items-center rounded-3xl border border-zinc-200 bg-white text-zinc-400">
          <div className="flex items-center gap-2 text-sm"><Loader2 size={18} className="animate-spin" />Loading ride requests…</div>
        </div>
      ) : requests.length === 0 ? (
        <div className="rounded-3xl border border-zinc-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400"><Clock3 size={25} /></div>
          <h2 className="mt-5 text-lg font-bold">No pending requests</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-zinc-500">You’re all caught up. New customer requests will appear here in real time.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((request, index) => (
            <RequestCard
              key={request._id}
              request={request}
              index={index}
              processingAction={processingId === request._id ? processingAction : null}
              disabled={processingId !== null}
              onAccept={() => void respondToRequest(request._id, "accept")}
              onReject={() => void respondToRequest(request._id, "reject")}
            />
          ))}
        </div>
      )}
    </main>
  );
}

function RequestCard({
  request,
  index,
  processingAction,
  disabled,
  onAccept,
  onReject,
}: {
  request: RideRequest;
  index: number;
  processingAction: "accept" | "reject" | null;
  disabled: boolean;
  onAccept: () => void;
  onReject: () => void;
}) {
  const VehicleIcon = request.vehicle?.type === "bike" ? Bike
    : request.vehicle?.type === "truck" ? Truck
      : request.vehicle?.type === "loading" ? Package
        : Car;
  const received = new Date(request.createdAt).toLocaleString("en-IN", {
    day: "numeric", month: "short", hour: "numeric", minute: "2-digit",
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.04, 0.2) }}
      className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 px-4 py-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-600"><UserRound size={17} /></div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{request.user?.name || "Customer"}</p>
            <p className="mt-0.5 flex flex-wrap items-center gap-1 text-xs text-zinc-400"><Clock3 size={12} />Received {received}{request.demo && <span className="ml-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-800">Demo preview</span>}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Estimated fare</p>
          <p className="mt-0.5 text-2xl font-black">₹{Number(request.fare || 0).toLocaleString("en-IN")}</p>
        </div>
      </div>

      <div className="grid gap-5 p-4 sm:p-5 md:grid-cols-[1fr_220px]">
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <RouteDetail label="Pickup" address={request.pickupAddress} pickup />
            <RouteDetail label="Drop-off" address={request.dropAddress} />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {request.vehicle && (
              <span className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-semibold text-zinc-700">
                <VehicleIcon size={14} className="text-zinc-500" />
                {request.vehicle.vehicleModel || request.vehicle.type || "Requested vehicle"}
                {request.vehicle.number && <span className="font-mono text-zinc-400">· {request.vehicle.number}</span>}
              </span>
            )}
            {request.userMobileNumber && (
              <a href={`tel:${request.userMobileNumber}`} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-600 hover:bg-zinc-50">
                <Phone size={13} /> {request.userMobileNumber}
              </a>
            )}
          </div>
          <p className="flex items-center gap-1.5 text-[11px] text-zinc-400"><ShieldCheck size={13} /> Fare is the customer’s estimate for this route.</p>
        </div>

        <div className="flex flex-row gap-2 border-t border-zinc-100 pt-4 md:flex-col md:justify-center md:border-l md:border-t-0 md:pl-5 md:pt-0">
          <button onClick={onReject} disabled={disabled} className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white text-sm font-bold text-zinc-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-50">
            {processingAction === "reject" ? <Loader2 size={15} className="animate-spin" /> : <X size={15} />} Decline
          </button>
          <button onClick={onAccept} disabled={disabled} className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-950 text-sm font-bold text-white transition hover:bg-zinc-800 disabled:opacity-50">
            {processingAction === "accept" ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />} Accept ride
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function RouteDetail({ label, address, pickup = false }: { label: string; address: string; pickup?: boolean }) {
  return (
    <div className="flex min-w-0 gap-3 rounded-xl bg-zinc-50 p-3">
      <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${pickup ? "bg-white text-zinc-700" : "bg-emerald-50 text-emerald-700"}`}>
        {pickup ? <MapPin size={14} /> : <Navigation size={14} />}
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">{label}</p>
        <p className="mt-1 line-clamp-2 text-sm leading-5 text-zinc-700">{address || "Address unavailable"}</p>
      </div>
    </div>
  );
}
