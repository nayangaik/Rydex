"use client";

import { useState, type ReactNode } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CalendarDays, IndianRupee, Wallet } from "lucide-react";

type Period = "Daily" | "Weekly" | "Monthly";
const daily = [
  { label: "Mon", amount: 1450, rides: 4 }, { label: "Tue", amount: 1980, rides: 5 },
  { label: "Wed", amount: 1260, rides: 3 }, { label: "Thu", amount: 2320, rides: 6 },
  { label: "Fri", amount: 1870, rides: 5 }, { label: "Sat", amount: 2940, rides: 7 },
  { label: "Today", amount: 2160, rides: 5 },
];
const weekly = [
  { label: "Week 1", amount: 8750, rides: 23 }, { label: "Week 2", amount: 10240, rides: 28 },
  { label: "Week 3", amount: 9340, rides: 25 }, { label: "This week", amount: 11860, rides: 31 },
];
const monthly = [
  { label: "Jul", amount: 28400, rides: 74 }, { label: "Aug", amount: 31200, rides: 82 },
  { label: "Sep", amount: 29750, rides: 79 }, { label: "Oct", amount: 35600, rides: 93 },
  { label: "Nov", amount: 33100, rides: 87 }, { label: "Dec", amount: 42150, rides: 108 },
];
const money = (value: number) => `₹${value.toLocaleString("en-IN")}`;
const compactMoney = (value: number) => value >= 1000 ? `₹${Math.round(value / 1000)}k` : `₹${value}`;

function ChartTip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-zinc-100 bg-white px-3 py-2.5 shadow-lg">
      <p className="text-xs font-semibold text-zinc-400">{label}</p>
      <p className="mt-1 text-sm font-black text-zinc-900">{money(payload[0].value)}</p>
      <p className="text-[11px] text-zinc-500">{payload[0].payload.rides} rides</p>
    </div>
  );
}

export default function PartnerEarningsDashboard() {
  const [period, setPeriod] = useState<Period>("Daily");
  const data = period === "Daily" ? daily : period === "Weekly" ? weekly : monthly;

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">Partner workspace</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Earnings</h1>
          <p className="mt-2 text-sm text-zinc-500">A clear view of your ride earnings by day, week, and month.</p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> Sample earnings · preview data
        </span>
      </header>

      <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Total earnings · all time" value="₹386,450" detail="Since joining Rydex" icon={<Wallet size={17} />} accent="emerald" />
        <SummaryCard label="This month" value="₹42,150" detail="108 completed rides" icon={<CalendarDays size={17} />} accent="blue" />
        <SummaryCard label="This week" value="₹11,860" detail="31 completed rides" icon={<IndianRupee size={17} />} accent="violet" />
        <SummaryCard label="Today" value="₹2,160" detail="5 completed rides" icon={<CalendarDays size={17} />} accent="amber" />
      </section>

      <section className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-black">Earnings overview</h2>
            <p className="mt-1 text-sm text-zinc-500">Income and completed rides by {period.toLowerCase()} period</p>
          </div>
          <div className="flex w-fit rounded-xl bg-zinc-100 p-1" role="tablist" aria-label="Earnings period">
            {(["Daily", "Weekly", "Monthly"] as Period[]).map((item) => (
              <button key={item} role="tab" aria-selected={period === item} onClick={() => setPeriod(item)}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition ${period === item ? "bg-zinc-950 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-900"}`}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barCategoryGap="30%" margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#f1f1f1" strokeDasharray="4 4" />
              <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "#a1a1aa", fontSize: 11 }} dy={8} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#a1a1aa", fontSize: 11 }} tickFormatter={compactMoney} />
              <Tooltip content={<ChartTip />} cursor={{ fill: "#f4f4f5", radius: 8 }} />
              <Bar dataKey="amount" radius={[7, 7, 2, 2]}>
                {data.map((entry, index) => <Cell key={entry.label} fill={index === data.length - 1 ? "#059669" : "#d4d4d8"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-zinc-100 pt-4 text-xs text-zinc-500">
          <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />Latest period</span>
          <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-zinc-300" />Earlier periods</span>
          <span className="ml-auto inline-flex items-center gap-1.5"><CalendarDays size={13} /> Updated today</span>
        </div>
      </section>
      <p className="mt-4 text-center text-xs text-zinc-400">All amounts and ride counts shown are sample data.</p>
    </main>
  );
}

function SummaryCard({ label, value, detail, icon, accent }: { label: string; value: string; detail: string; icon: ReactNode; accent: string }) {
  const colors: Record<string, string> = {
    emerald: "bg-emerald-50 text-emerald-700", blue: "bg-blue-50 text-blue-700",
    violet: "bg-violet-50 text-violet-700", amber: "bg-amber-50 text-amber-700",
  };
  return (
    <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-zinc-500">{label}</p>
        <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${colors[accent]}`}>{icon}</span>
      </div>
      <p className="mt-4 text-2xl font-black tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-zinc-400">{detail}</p>
    </article>
  );
}
