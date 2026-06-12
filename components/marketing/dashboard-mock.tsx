"use client";

import { motion } from "framer-motion";
import { TrendingUp, Calendar, Check, ArrowUpRight } from "lucide-react";

/**
 * Stylized dashboard preview that doubles as the hero visual.
 * Pure B/W, subtle depth, no real interactivity — feels like a screenshot.
 */
export function DashboardMock() {
  return (
    <div className="relative">
      {/* Subtle ambient glow behind the frame */}
      <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-ink-100 to-transparent blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-ink-200/60 bg-white shadow-[0_24px_80px_-32px_rgba(0,0,0,0.25)] ring-1 ring-ink-900/[0.04]">
        {/* Faux window chrome */}
        <div className="flex items-center justify-between border-b border-ink-100 bg-ink-50/60 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
          </div>
          <span className="rounded-md bg-white px-2.5 py-0.5 text-[10px] font-mono text-ink-500 ring-1 ring-inset ring-ink-200">
            ohp.co/atelier
          </span>
          <div className="h-2.5 w-10" />
        </div>

        <div className="grid grid-cols-[140px_1fr]">
          {/* Sidebar */}
          <div className="hidden flex-col gap-1 border-r border-ink-100 bg-white p-3 sm:flex">
            <div className="mb-2 flex items-center gap-1.5 px-2">
              <div className="h-5 w-5 rounded-md bg-ink-950" />
              <span className="text-xs font-bold tracking-tight">ohp</span>
            </div>
            {[
              { name: "Dashboard", active: true },
              { name: "Bookings" },
              { name: "Customers" },
              { name: "Payments" },
              { name: "Settings" },
            ].map((it) => (
              <div
                key={it.name}
                className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] font-semibold ${
                  it.active ? "bg-ink-950 text-white" : "text-ink-500"
                }`}
              >
                <span className={`h-1 w-1 rounded-full ${it.active ? "bg-white" : "bg-ink-300"}`} />
                {it.name}
              </div>
            ))}
          </div>

          {/* Main content */}
          <div className="space-y-3 p-3 sm:p-4">
            {/* Greeting */}
            <div>
              <p className="text-[10px] font-semibold text-ink-400">Today · Thursday</p>
              <p className="font-display text-sm font-extrabold sm:text-base">Welcome back, Maya</p>
            </div>

            {/* Metric strip */}
            <div className="grid grid-cols-3 gap-2">
              <Metric label="Bookings" value="24" delta="+12%" />
              <Metric label="Revenue" value="$1.8k" delta="+8%" />
              <Metric label="Showed up" value="92%" delta="+3%" />
            </div>

            {/* Chart */}
            <div className="rounded-lg border border-ink-100 bg-white p-3">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-ink-500">
                  This week
                </span>
                <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-mint-700">
                  <TrendingUp className="h-2.5 w-2.5" /> +18%
                </span>
              </div>
              <MiniChart />
            </div>

            {/* Upcoming bookings */}
            <div className="rounded-lg border border-ink-100 bg-white">
              <div className="flex items-center justify-between border-b border-ink-100 px-3 py-2">
                <span className="text-[10px] font-bold text-ink-900">Today's bookings</span>
                <ArrowUpRight className="h-3 w-3 text-ink-400" />
              </div>
              <div className="divide-y divide-ink-50">
                {[
                  { who: "Elena Park", what: "60-min consult", time: "10:30", paid: true },
                  { who: "Marcus Cho", what: "Studio session", time: "13:00", paid: true },
                  { who: "Aïcha Diop", what: "Discovery call", time: "16:15", paid: false },
                ].map((b) => (
                  <motion.div
                    key={b.who}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center gap-2 px-3 py-2"
                  >
                    <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink-100 text-[10px] font-bold text-ink-900">
                      {b.who.split(" ").map((s) => s[0]).join("")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-semibold text-ink-900">{b.who}</p>
                      <p className="truncate text-[10px] text-ink-500">{b.what}</p>
                    </div>
                    <span className="text-[10px] font-bold tabular-nums text-ink-700">{b.time}</span>
                    {b.paid ? (
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-mint-100 text-mint-700">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                    ) : (
                      <span className="text-[9px] font-bold text-ink-400">·</span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating "live booking" toast for life */}
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute -bottom-4 -left-4 hidden items-center gap-2.5 rounded-2xl border border-ink-200 bg-white px-3 py-2 shadow-card sm:flex"
      >
        <div className="grid h-8 w-8 place-items-center rounded-xl bg-ink-950 text-white">
          <Calendar className="h-3.5 w-3.5" />
        </div>
        <div className="text-xs">
          <p className="font-bold text-ink-900">New booking</p>
          <p className="text-ink-500">Discovery call · $80</p>
        </div>
        <span className="relative ml-1 flex h-2 w-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-mint-500 opacity-60" />
          <span className="relative h-full w-full rounded-full bg-mint-500" />
        </span>
      </motion.div>
    </div>
  );
}

function Metric({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <div className="rounded-lg border border-ink-100 bg-white p-2.5">
      <p className="text-[9px] font-bold uppercase tracking-wider text-ink-500">{label}</p>
      <p className="mt-0.5 font-display text-base font-black tabular-nums text-ink-900">{value}</p>
      <p className="text-[9px] font-semibold text-mint-700">{delta}</p>
    </div>
  );
}

function MiniChart() {
  const points = [22, 30, 26, 38, 32, 48, 56];
  const max = Math.max(...points) * 1.2;
  const w = 100, h = 32;
  const path = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * w;
      const y = h - (p / max) * h;
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");
  const area = `${path} L ${w} ${h} L 0 ${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h + 8}`} className="w-full">
      <defs>
        <linearGradient id="mockFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0a0a" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill="url(#mockFill)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      />
      <motion.path
        d={path}
        fill="none"
        stroke="#0a0a0a"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
      />
    </svg>
  );
}
