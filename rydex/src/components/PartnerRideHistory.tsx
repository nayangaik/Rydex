"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Bike,
  Car,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Loader2,
  MapPin,
  Package,
  Search,
  Truck,
  UserRound,
  XCircle,
} from "lucide-react";

type RideStatus = "completed" | "cancelled" | "rejected" | "expired";
type HistoryFilter = "all" | RideStatus;

interface HistoryRide {
  _id: string;
  pickupAddress?: string;
  dropAddress?: string;
  fare: number;
  status: string;
  paymentStatus?: string;
  paymentMethod?: string | null;
  createdAt: string;
  completedAt?: string | null;
  user?: { name?: string | null } | null;
  userMobileNumber?: string | null;
  vehicle?: { type?: string; vehicleModel?: string; number?: string } | null;
}

const PAGE_SIZE = 20;
const HISTORY_STATUSES = new Set<RideStatus>(["completed", "cancelled", "rejected", "expired"]);

const FILTERS: { id: HistoryFilter; label: string }[] = [
  { id: "all", label: "All past rides" },
  { id: "completed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" },
  { id: "rejected", label: "Declined / expired" },
];

export default function PartnerRideHistory() {
  const [rides, setRides] = useState<HistoryRide[]>([]);
  const [filter, setFilter] = useState<HistoryFilter>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const loadPage = useCallback(async (nextPage: number) => {
    if (nextPage === 1) setLoading(true);
    else setLoadingMore(true);
    setError("");
    try {
      const response = await fetch(`/api/partner/bookings?page=${nextPage}&limit=${PAGE_SIZE}&status=all`, { cache: "no-store" });
      if (!response.ok) throw new Error("Could not load ride history");
      const data = await response.json();
      const pastRides = (data.bookings ?? []).filter((ride: HistoryRide) => HISTORY_STATUSES.has(ride.status as RideStatus));
      setRides((current) => nextPage === 1 ? pastRides : [...current, ...pastRides]);
      setPage(nextPage);
      setTotal(Number(data.total) || 0);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load ride history");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => { void loadPage(1); }, [loadPage]);

  const filteredRides = useMemo(() => {
    const query = search.trim().toLowerCase();
    return rides.filter((ride) => {
      const matchesFilter = filter === "all"
        || ride.status === filter
        || (filter === "rejected" && ride.status === "expired");
      const searchable = [
        ride.user?.name,
        ride.pickupAddress,
        ride.dropAddress,
        ride.vehicle?.vehicleModel,
        ride.vehicle?.number,
      ].filter(Boolean).join(" ").toLowerCase();
      return matchesFilter && (!query || searchable.includes(query));
    });
  }, [rides, filter, search]);

  const hasMore = page > 0 && page * PAGE_SIZE < total;

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <header className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">Partner workspace</p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Ride history</h1>
            <p className="mt-2 text-sm text-zinc-500">Past completed, cancelled, and declined ride requests.</p>
          </div>
          {!loading && <p className="text-sm font-semibold text-zinc-500">{rides.length} past {rides.length === 1 ? "ride" : "rides"} loaded</p>}
        </div>
      </header>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id)}
              className={`shrink-0 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${filter === item.id ? "border-zinc-950 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-400 hover:text-zinc-900"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <label className="flex h-10 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 text-zinc-400 sm:w-64">
          <Search size={15} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search rides" className="min-w-0 flex-1 bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400" />
        </label>
      </div>

      {loading ? (
        <div className="grid min-h-64 place-items-center rounded-3xl border border-zinc-200 bg-white text-zinc-400">
          <div className="flex items-center gap-2 text-sm"><Loader2 size={18} className="animate-spin" />Loading ride history…</div>
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-red-200 bg-white px-6 py-14 text-center">
          <p className="text-sm font-semibold text-red-700">{error}</p>
          <button onClick={() => void loadPage(1)} className="mt-4 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white">Try again</button>
        </div>
      ) : filteredRides.length === 0 ? (
        <div className="rounded-3xl border border-zinc-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400"><Clock3 size={25} /></div>
          <h2 className="mt-5 text-lg font-bold">{rides.length ? "No rides match this view" : "No past rides yet"}</h2>
          <p className="mt-2 text-sm text-zinc-500">Completed and closed ride requests will show here.</p>
          {rides.length > 0 && <button onClick={() => { setFilter("all"); setSearch(""); }} className="mt-4 text-sm font-semibold underline underline-offset-4">Clear filters</button>}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredRides.map((ride, index) => <RideCard key={ride._id} ride={ride} index={index} />)}
          {hasMore && (
            <div className="pt-3 text-center">
              <button onClick={() => void loadPage(page + 1)} disabled={loadingMore} className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 text-sm font-bold text-zinc-700 transition hover:border-zinc-400 disabled:opacity-50">
                {loadingMore ? <Loader2 size={15} className="animate-spin" /> : <ChevronDown size={15} />}
                Load more rides
              </button>
            </div>
          )}
        </div>
      )}
    </main>
  );
}

function RideCard({ ride, index }: { ride: HistoryRide; index: number }) {
  const isComplete = ride.status === "completed";
  const VehicleIcon = ride.vehicle?.type === "bike" ? Bike
    : ride.vehicle?.type === "truck" ? Truck
      : ride.vehicle?.type === "loading" ? Package
        : Car;
  const date = new Date(ride.completedAt || ride.createdAt);
  const dateLabel = date.toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
  const statusLabel = ride.status === "rejected" ? "Declined" : ride.status === "expired" ? "Expired" : ride.status;

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.025, 0.2) }}
      className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-600"><UserRound size={17} /></div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{ride.user?.name || "Customer"}</p>
            <p className="mt-0.5 text-xs text-zinc-400">{dateLabel}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold capitalize ${isComplete ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-zinc-200 bg-zinc-50 text-zinc-600"}`}>
            {isComplete ? <CheckCircle2 size={12} /> : <XCircle size={12} />}{statusLabel}
          </span>
          <p className="text-sm font-black">₹{Number(ride.fare || 0).toLocaleString("en-IN")}</p>
        </div>
      </div>

      <div className="grid gap-4 px-4 py-4 sm:grid-cols-[1fr_auto] sm:items-center sm:px-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <RoutePoint label="Pickup" address={ride.pickupAddress} color="bg-zinc-900" />
          <RoutePoint label="Drop-off" address={ride.dropAddress} color="bg-emerald-500" />
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-zinc-100 pt-3 text-xs text-zinc-500 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
          {ride.vehicle && (
            <span className="inline-flex items-center gap-1.5"><VehicleIcon size={14} />{ride.vehicle.vehicleModel || "Vehicle"}{ride.vehicle.number ? ` · ${ride.vehicle.number}` : ""}</span>
          )}
          <span className="rounded-lg bg-zinc-100 px-2.5 py-1 capitalize">{ride.paymentMethod || ride.paymentStatus || "Payment pending"}</span>
        </div>
      </div>
    </motion.article>
  );
}

function RoutePoint({ label, address, color }: { label: string; address?: string; color: string }) {
  return (
    <div className="flex min-w-0 items-start gap-2.5">
      <div className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${color}`} />
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">{label}</p>
        <p className="mt-0.5 line-clamp-2 text-sm leading-5 text-zinc-700">{address || "Address unavailable"}</p>
      </div>
      <MapPin size={13} className="mt-1 shrink-0 text-zinc-300" />
    </div>
  );
}
