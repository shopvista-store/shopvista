"use client";

import { motion } from "framer-motion";
import { Calendar, CreditCard, BarChart3 } from "lucide-react";

const callouts = [
  {
    icon: Calendar,
    title: "Bookings",
    body: "Every booking auto-syncs to your calendar with reminders baked in.",
    position: "left-top",
  },
  {
    icon: CreditCard,
    title: "Payments",
    body: "Money in your account the moment a customer hits confirm.",
    position: "right-mid",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    body: "See what's working — bookings, no-shows, top services, repeat customers.",
    position: "left-bottom",
  },
];

export function ProductShowcase() {
  return (
    <section id="showcase" className="relative overflow-hidden bg-ink-50/50 py-16 sm:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink-400">
            See it in action
          </p>
          <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-ink-950 sm:text-5xl">
            One dashboard.
            <br />
            <span className="text-ink-400">Everything in its place.</span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto mt-12 max-w-5xl"
        >
          {/* Desktop callouts (absolute) */}
          {callouts.map((c, i) => (
            <Callout key={c.title} {...c} index={i} />
          ))}

          {/* Dashboard frame */}
          <div className="relative overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-[0_40px_120px_-40px_rgba(0,0,0,0.4)] ring-1 ring-ink-900/[0.04]">
            <DashboardLarge />
          </div>
        </motion.div>

        {/* Mobile callouts (stacked below) */}
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 lg:hidden">
          {callouts.map((c) => (
            <div
              key={c.title}
              className="flex items-start gap-3 rounded-2xl border border-ink-100 bg-white p-4"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink-950 text-white">
                <c.icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink-950">{c.title}</p>
                <p className="mt-0.5 text-[13px] text-ink-600">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Callout({
  icon: Icon,
  title,
  body,
  position,
  index,
}: (typeof callouts)[number] & { index: number }) {
  const positionStyles: Record<string, string> = {
    "left-top": "-left-8 top-12 -translate-x-full",
    "right-mid": "-right-8 top-1/2 translate-x-full -translate-y-1/2",
    "left-bottom": "-left-8 bottom-12 -translate-x-full",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: position.startsWith("left") ? -10 : 10 }}
      whileInView={{ opacity: 1, x: position.startsWith("left") ? "-100%" : "100%" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
      className={`absolute z-10 hidden w-64 rounded-2xl border border-ink-100 bg-white p-4 shadow-card lg:block ${positionStyles[position]}`}
    >
      <div className="flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ink-950 text-white">
          <Icon className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-bold text-ink-950">{title}</p>
          <p className="mt-0.5 text-[12px] leading-relaxed text-ink-600">{body}</p>
        </div>
      </div>
      {/* Connector dot */}
      <span
        className={`absolute top-1/2 -translate-y-1/2 grid h-2 w-2 place-items-center ${
          position.startsWith("left") ? "-right-1" : "-left-1"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-ink-950" />
      </span>
    </motion.div>
  );
}

function DashboardLarge() {
  return (
    <div>
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-ink-100 bg-ink-50/60 px-5 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-ink-200" />
          <span className="h-3 w-3 rounded-full bg-ink-200" />
          <span className="h-3 w-3 rounded-full bg-ink-200" />
        </div>
        <span className="rounded-md bg-white px-3 py-1 text-xs font-mono text-ink-500 ring-1 ring-inset ring-ink-200">
          ohp.co/atelier · Dashboard
        </span>
        <div className="h-3 w-12" />
      </div>

      <div className="grid grid-cols-[180px_1fr]">
        {/* Sidebar */}
        <div className="hidden flex-col gap-1 border-r border-ink-100 bg-white p-4 sm:flex">
          <div className="mb-3 flex items-center gap-2 px-2">
            <div className="h-6 w-6 rounded-lg bg-ink-950" />
            <span className="text-sm font-extrabold tracking-tight">ohp</span>
          </div>
          {[
            { name: "Dashboard", active: true },
            { name: "Bookings", badge: "12" },
            { name: "Customers" },
            { name: "Payments" },
            { name: "Analytics" },
            { name: "Settings" },
          ].map((it) => (
            <div
              key={it.name}
              className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-xs font-semibold ${
                it.active ? "bg-ink-950 text-white" : "text-ink-600"
              }`}
            >
              <span>{it.name}</span>
              {it.badge && (
                <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[9px] font-bold">
                  {it.badge}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Main */}
        <div className="space-y-4 p-5 sm:p-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">
                Thursday · May 30
              </p>
              <p className="mt-0.5 font-display text-xl font-black tracking-tight text-ink-950 sm:text-2xl">
                Welcome back, Maya
              </p>
            </div>
            <div className="rounded-lg bg-ink-950 px-3 py-1.5 text-[11px] font-bold text-white">
              + New service
            </div>
          </div>

          {/* Big metrics */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Bookings this week", value: "84", delta: "+12%" },
              { label: "Revenue", value: "$6,240", delta: "+18%" },
              { label: "Show rate", value: "94%", delta: "+3%" },
            ].map((m) => (
              <div key={m.label} className="rounded-xl border border-ink-100 bg-white p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-500">
                  {m.label}
                </p>
                <p className="mt-1 font-display text-xl font-black tabular-nums text-ink-950 sm:text-2xl">
                  {m.value}
                </p>
                <p className="text-[10px] font-semibold text-mint-700">{m.delta}</p>
              </div>
            ))}
          </div>

          {/* Chart + Bookings */}
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-5">
            <div className="rounded-xl border border-ink-100 bg-white p-4 lg:col-span-3">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-bold text-ink-900">Weekly revenue</p>
                <span className="text-[10px] font-semibold text-mint-700">+18% vs last week</span>
              </div>
              <BigChart />
            </div>
            <div className="rounded-xl border border-ink-100 bg-white lg:col-span-2">
              <div className="flex items-center justify-between border-b border-ink-100 px-4 py-2.5">
                <p className="text-xs font-bold text-ink-900">Upcoming today</p>
                <span className="text-[10px] font-semibold text-ink-500">5 bookings</span>
              </div>
              <div className="divide-y divide-ink-50">
                {[
                  { who: "EP", name: "Elena Park", at: "10:30" },
                  { who: "MC", name: "Marcus Cho", at: "13:00" },
                  { who: "AD", name: "Aïcha Diop", at: "16:15" },
                ].map((b) => (
                  <div key={b.name} className="flex items-center gap-2 px-4 py-2">
                    <div className="grid h-7 w-7 place-items-center rounded-full bg-ink-100 text-[10px] font-bold text-ink-900">
                      {b.who}
                    </div>
                    <p className="flex-1 truncate text-[11px] font-semibold text-ink-900">{b.name}</p>
                    <span className="font-mono text-[10px] tabular-nums text-ink-500">{b.at}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BigChart() {
  const points = [22, 30, 26, 38, 32, 48, 56];
  const max = Math.max(...points) * 1.2;
  const w = 200, h = 60;
  const path = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * w;
      const y = h - (p / max) * h;
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");
  const area = `${path} L ${w} ${h} L 0 ${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h + 12}`} className="w-full">
      <defs>
        <linearGradient id="bigFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0a0a" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#bigFill)" />
      <path
        d={path}
        fill="none"
        stroke="#0a0a0a"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map((p, i) => {
        const x = (i / (points.length - 1)) * w;
        const y = h - (p / max) * h;
        return <circle key={i} cx={x} cy={y} r={2} fill="#fff" stroke="#0a0a0a" strokeWidth={1.5} />;
      })}
    </svg>
  );
}
