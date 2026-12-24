"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { motion } from "framer-motion";
import { signOut, useSession } from "next-auth/react";
import {
  ArrowRight, BarChart3, CarFront, CheckCircle2, Coins, CreditCard,
  FileCheck2, Handshake, LayoutDashboard, LogOut, RefreshCw, ShieldCheck,
  UserRound, Users, Video, Wallet,
} from "lucide-react";
import ReviewList from "./_components/ReviewList";
import type { Stats } from "./types";

type Section = "users" | "partners" | "vehicles" | "pricing" | "collection" | "analytics" | "payments" | "profile";
type PartnerQueue = "requests" | "kyc" | "authorize";
type UserPreview = {
  userId: string;
  status: string;
  createdAt: string;
  profile?: { name?: string | null; city?: string | null; state?: string | null } | null;
};

const NAV_ITEMS: { id: Section; label: string; icon: typeof Users; later?: boolean }[] = [
  { id: "users", label: "Users", icon: Users },
  { id: "partners", label: "Partners", icon: Handshake },
  { id: "vehicles", label: "Vehicles", icon: CarFront, later: true },
  { id: "pricing", label: "Pricing", icon: Coins, later: true },
  { id: "collection", label: "Collection", icon: Wallet, later: true },
  { id: "analytics", label: "Reports & analytics", icon: BarChart3, later: true },
  { id: "payments", label: "Manage payments", icon: CreditCard, later: true },
  { id: "profile", label: "My profile", icon: UserRound },
];

export default function AdminDashboard() {
  const { data: session } = useSession();
  const [stats, setStats] = useState<Stats | null>(null);
  const [vendorReviews, setVendorReviews] = useState<any[]>([]);
  const [videoKycReviews, setVideoKycReviews] = useState<any[]>([]);
  const [authorizationReady, setAuthorizationReady] = useState<any[]>([]);
  const [users, setUsers] = useState<UserPreview[]>([]);
  const [section, setSection] = useState<Section>("users");
  const [partnerQueue, setPartnerQueue] = useState<PartnerQueue>("requests");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => { void loadAll(); }, []);

  async function loadAll() {
    setLoading(true);
    setError("");
    const results = await Promise.allSettled([
      api.get("/api/admin/dashboard", { errorHandling: "local" }),
      api.get("/api/admin/vendors/video-kyc/pending", { errorHandling: "local" }),
      api.get("/api/admin/users", { errorHandling: "local" }),
    ]);
    const [dashboardResult, kycResult, usersResult] = results;
    if (dashboardResult.status === "fulfilled") {
      setStats(dashboardResult.value.data.stats);
      setVendorReviews(dashboardResult.value.data.pendingVendors ?? []);
      setAuthorizationReady(dashboardResult.value.data.authorizationReady ?? []);
    } else setError("Could not load partner review queues.");
    if (kycResult.status === "fulfilled") setVideoKycReviews(kycResult.value.data ?? []);
    else setError("Could not load the video KYC queue.");
    if (usersResult.status === "fulfilled") setUsers(usersResult.value.data ?? []);
    else setError("Could not load users.");
    setLoading(false);
  }

  const newUsers = useMemo(() => [...users].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 8), [users]);
  const newUserCount = users.filter((user) => Date.now() - new Date(user.createdAt).getTime() < 30 * 86400000).length;
  const partnerCounts = { requests: vendorReviews.length, kyc: videoKycReviews.length, authorize: authorizationReady.length };
  const sectionTitle = NAV_ITEMS.find((item) => item.id === section)?.label ?? "Admin";

  return (
    <div className="min-h-screen bg-[#f6f7f8] text-zinc-950">
      <div className="flex min-h-screen">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-zinc-200 bg-white px-4 py-5 lg:flex">
          <Link href="/home" className="mb-8 flex items-center gap-3 px-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-zinc-950 text-lg font-black text-white">R</span>
            <span><span className="block text-sm font-black tracking-wide">RYDEX</span><span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-400">Admin workspace</span></span>
          </Link>
          <p className="mb-2 px-3 text-[10px] font-black uppercase tracking-[0.18em] text-zinc-400">Workspace</p>
          <nav className="space-y-1" aria-label="Admin sections">
            {NAV_ITEMS.map((item) => <SidebarLink key={item.id} {...item} active={section === item.id} onClick={() => !item.later && setSection(item.id)} />)}
          </nav>
          <div className="mt-auto border-t border-zinc-100 pt-4">
            <div className="mb-3 flex items-center gap-3 px-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-zinc-100 text-xs font-black text-zinc-600">{(session?.user?.name || "A").slice(0, 1).toUpperCase()}</div>
              <div className="min-w-0"><p className="truncate text-xs font-bold">{session?.user?.name || "Admin"}</p><p className="truncate text-[10px] text-zinc-400">Administrator</p></div>
            </div>
            <button onClick={() => void signOut({ callbackUrl: "/" })} className="flex h-10 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-zinc-500 transition hover:bg-red-50 hover:text-red-700"><LogOut size={16} />Log out</button>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 lg:hidden"><span className="grid h-8 w-8 place-items-center rounded-xl bg-zinc-950 font-black text-white">R</span><span className="text-xs font-black">RYDEX ADMIN</span></div>
              <p className="hidden text-sm font-semibold text-zinc-500 lg:block">Operations / <span className="text-zinc-900">{sectionTitle}</span></p>
              <button onClick={() => void loadAll()} disabled={loading} className="ml-auto inline-flex h-9 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-bold text-zinc-600 hover:bg-zinc-50 disabled:opacity-50"><RefreshCw size={13} className={loading ? "animate-spin" : ""} />Refresh</button>
            </div>
            <nav className="mt-3 flex gap-1 overflow-x-auto pb-0.5 lg:hidden" aria-label="Admin sections">
              {NAV_ITEMS.map((item) => <SidebarLink key={item.id} {...item} active={section === item.id} compact onClick={() => setSection(item.id)} />)}
              <button onClick={() => void signOut({ callbackUrl: "/" })} className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-zinc-500"><LogOut size={14} />Logout</button>
            </nav>
          </header>

          <main className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">Rydex operations</p>
              <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">{sectionTitle}</h1>
            </div>
            {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}
            {loading ? <LoadingState /> : (
              <motion.div key={section} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                {section === "users" && <UsersSection users={newUsers} recentCount={newUserCount} totalCount={users.length} />}
                {section === "partners" && <PartnersSection queues={partnerCounts} active={partnerQueue} setActive={setPartnerQueue} vendorReviews={vendorReviews} kycReviews={videoKycReviews} authorizationReady={authorizationReady} authorizedCount={stats?.authorized ?? 0} />}
                {section === "vehicles" && <ComingSoon title="Vehicle management" description="Vehicle review and fleet controls will be added here." />}
                {section === "pricing" && <ComingSoon title="Pricing review" description="Partner pricing review controls will be organized here." />}
                {section === "collection" && <ComingSoon title="Collection" description="Collection tracking and reconciliation will be available here." />}
                {section === "analytics" && <ComingSoon title="Reports & analytics" description="Operational reports and performance analytics will be added here." />}
                {section === "payments" && <ComingSoon title="Manage payments" description="Partner payout and payment management tools will be added here." />}
                {section === "profile" && <ProfileSection name={session?.user?.name || "Admin"} email={session?.user?.email || ""} />}
              </motion.div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

function SidebarLink({ id, label, icon: Icon, active, later, compact, onClick }: { id: Section; label: string; icon: typeof Users; active: boolean; later?: boolean; compact?: boolean; onClick: () => void }) {
  return <button data-section={id} onClick={onClick} disabled={later} title={later ? "Coming soon" : label} className={`flex w-full shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${compact ? "w-auto whitespace-nowrap" : ""} ${active ? "bg-zinc-950 text-white shadow-sm" : later ? "cursor-not-allowed text-zinc-300" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"}`}>
    <Icon size={16} />{label}{later && <span className={`ml-auto rounded-full px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wide ${compact ? "hidden" : "bg-zinc-100 text-zinc-400"}`}>Later</span>}
  </button>;
}

function UsersSection({ users, recentCount, totalCount }: { users: UserPreview[]; recentCount: number; totalCount: number }) {
  return <div className="space-y-5">
    <div className="grid gap-3 sm:grid-cols-2"><Metric label="New users · last 30 days" value={recentCount} icon={<Users size={18} />} /><Metric label="All user accounts" value={totalCount} icon={<UserRound size={18} />} /></div>
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><h2 className="text-lg font-black">Recent accounts</h2><p className="mt-1 text-sm text-zinc-500">Limited profile preview. Open a record to review details or suspend access.</p></div><Link href="/admin/users" className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-xs font-bold text-white hover:bg-zinc-800">Manage user accounts <ArrowRight size={13} /></Link></div>
    <NewUserList users={users} />
  </div>;
}

function PartnersSection({ queues, active, setActive, vendorReviews, kycReviews, authorizationReady, authorizedCount }: { queues: Record<PartnerQueue, number>; active: PartnerQueue; setActive: (queue: PartnerQueue) => void; vendorReviews: any[]; kycReviews: any[]; authorizationReady: any[]; authorizedCount: number }) {
  const tabs: { id: PartnerQueue; label: string; icon: typeof FileCheck2 }[] = [
    { id: "requests", label: "Partner requests", icon: FileCheck2 },
    { id: "kyc", label: "Video KYC", icon: Video },
    { id: "authorize", label: "Authorization", icon: ShieldCheck },
  ];
  return <div className="space-y-5">
    <section className="grid gap-3 sm:grid-cols-3">
      <Metric label="Partner requests" value={queues.requests} icon={<FileCheck2 size={18} />} />
      <Metric label="Video KYC queue" value={queues.kyc} icon={<Video size={18} />} />
      <Metric label="Ready to authorize" value={queues.authorize} detail={`${authorizedCount} already authorized`} icon={<ShieldCheck size={18} />} />
    </section>
    <div className="flex gap-2 overflow-x-auto rounded-2xl border border-zinc-200 bg-white p-2">
      {tabs.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setActive(id)} className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${active === id ? "bg-zinc-950 text-white" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"}`}><Icon size={14} />{label}<span className={`rounded-full px-1.5 py-0.5 text-[10px] ${active === id ? "bg-white/15 text-white" : "bg-zinc-100 text-zinc-500"}`}>{queues[id]}</span></button>)}
    </div>
    {active === "requests" && <ReviewList data={vendorReviews} type="vendor" />}
    {active === "kyc" && <ReviewList data={kycReviews} type="kyc" />}
    {active === "authorize" && <AuthorizationList data={authorizationReady} />}
  </div>;
}

function Metric({ label, value, detail, icon }: { label: string; value: number; detail?: string; icon: ReactNode }) {
  return <article className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"><div className="flex items-center justify-between"><p className="text-xs font-semibold text-zinc-500">{label}</p><span className="grid h-9 w-9 place-items-center rounded-xl bg-zinc-100 text-zinc-700">{icon}</span></div><p className="mt-4 text-3xl font-black">{value}</p>{detail && <p className="mt-1 text-[11px] text-zinc-400">{detail}</p>}</article>;
}

function NewUserList({ users }: { users: UserPreview[] }) {
  if (!users.length) return <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center text-sm text-zinc-400">No recent accounts found.</div>;
  return <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
    <div className="grid grid-cols-[1fr_auto] border-b border-zinc-100 px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400"><span>Limited profile</span><span>Account status</span></div>
    {users.map((user) => <Link key={user.userId} href={`/admin/users/${encodeURIComponent(user.userId)}`} className="flex items-center gap-3 border-b border-zinc-100 px-5 py-4 last:border-0 hover:bg-zinc-50">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-zinc-100 text-sm font-black text-zinc-600">{(user.profile?.name || "U").slice(0, 1).toUpperCase()}</div>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{user.profile?.name || "New user"}</p><p className="text-xs text-zinc-400">{[user.profile?.city, user.profile?.state].filter(Boolean).join(", ") || "Region not provided"} · joined {new Date(user.createdAt).toLocaleDateString()}</p></div>
      <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold capitalize ${user.status === "suspended" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"}`}>{user.status}</span><ArrowRight size={14} className="text-zinc-300" />
    </Link>)}
  </div>;
}

function AuthorizationList({ data }: { data: any[] }) {
  if (!data.length) return <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center"><CheckCircle2 className="mx-auto mb-3 text-emerald-600" size={24} /><p className="text-sm font-bold">No partners are ready for final authorization</p><p className="mt-1 text-xs text-zinc-400">A partner appears here after KYC, documents, bank and vehicle pricing are approved.</p></div>;
  return <div className="space-y-3">{data.map((partner) => <div key={partner._id} className="flex flex-col gap-4 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><ShieldCheck size={19} /></div><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{partner.name}</p><p className="truncate text-xs text-zinc-400">{partner.vehicle?.vehicleModel} · {partner.vehicle?.type} · {partner.vehicle?.number}</p><p className="mt-2 text-[11px] font-semibold text-emerald-700">Documents · Bank · Video KYC · Pricing verified</p></div><Link href={`/admin/vendors/${partner._id}`} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-xs font-bold text-white hover:bg-zinc-800">Review & authorize <ArrowRight size={13} /></Link></div>)}</div>;
}

function ComingSoon({ title, description }: { title: string; description: string }) {
  return <div className="grid min-h-72 place-items-center rounded-3xl border border-dashed border-zinc-300 bg-white p-8 text-center"><div><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-zinc-100 text-zinc-500"><LayoutDashboard size={20} /></span><h2 className="mt-4 text-lg font-black">{title}</h2><p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">{description}</p><span className="mt-4 inline-flex rounded-full bg-zinc-100 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-zinc-500">Coming soon</span></div></div>;
}

function ProfileSection({ name, email }: { name: string; email: string }) {
  return <section className="max-w-xl rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-zinc-950 text-xl font-black text-white">{name.slice(0, 1).toUpperCase()}</div><h2 className="mt-4 text-lg font-black">{name}</h2><p className="mt-1 text-sm text-zinc-500">{email || "Admin account"}</p><span className="mt-4 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">Administrator</span></section>;
}

function LoadingState() {
  return <div className="grid min-h-64 place-items-center rounded-2xl border border-zinc-200 bg-white text-sm text-zinc-400"><span className="inline-flex items-center gap-2"><RefreshCw size={15} className="animate-spin" />Loading admin workspace</span></div>;
}
