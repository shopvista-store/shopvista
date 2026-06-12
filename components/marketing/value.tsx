"use client";

import { motion } from "framer-motion";
import { CalendarCheck, CreditCard, Bell } from "lucide-react";

const rows = [
  {
    icon: CalendarCheck,
    title: "A booking page that works",
    body: "Share one link. Customers pick a time, enter details, and book — no app, no login, no back-and-forth.",
    visual: <BookingVisual />,
  },
  {
    icon: CreditCard,
    title: "Payments, taken upfront",
    body: "Charge a deposit or the full amount at checkout. Card, Apple Pay, or pay-later — money in your account instantly.",
    visual: <PaymentVisual />,
  },
  {
    icon: Bell,
    title: "Confirmations, on autopilot",
    body: "Both sides get an instant confirmation. Reminders go out before the appointment. No-shows drop.",
    visual: <ConfirmVisual />,
  },
];

export function Value() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-black py-20 text-white sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/40">
            One link does it all
          </p>
          <h2 className="mt-4 font-display text-3xl font-black leading-tight tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
            Everything between
            <br className="hidden sm:block" /> &ldquo;can I book?&rdquo; and &ldquo;see you then.&rdquo;
          </h2>
        </div>

        <div className="mx-auto mt-16 max-w-5xl space-y-4">
          {rows.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 md:grid-cols-2 md:gap-12 ${
                i % 2 === 1 ? "md:[direction:rtl]" : ""
              }`}
            >
              <div className="md:[direction:ltr]">
                <div className="inline-grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white">
                  <r.icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {r.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/55">{r.body}</p>
              </div>
              <div className="flex justify-center md:[direction:ltr]">{r.visual}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --- Compact product visuals (real UI, not decoration) --- */

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full max-w-[300px] overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] p-1.5">
      <div className="overflow-hidden rounded-xl bg-white">{children}</div>
    </div>
  );
}

function BookingVisual() {
  return (
    <Shell>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-extrabold text-ink-950">Choose a time</span>
          <span className="text-[10px] text-ink-400">Thu · May 30</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {["9:00", "9:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30"].map((t, i) => (
            <div
              key={t}
              className={`rounded-md py-1.5 text-center text-[9px] font-semibold ${
                i === 3 ? "bg-ink-950 text-white" : "border border-ink-100 text-ink-700"
              }`}
            >
              {t}
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg bg-ink-950 py-2 text-center text-[10px] font-bold text-white">
          Book 10:30
        </div>
      </div>
    </Shell>
  );
}

function PaymentVisual() {
  return (
    <Shell>
      <div className="p-4">
        <div className="flex items-center justify-between rounded-lg bg-ink-50 px-3 py-2">
          <span className="text-[10px] text-ink-600">Cut & style</span>
          <span className="text-[11px] font-extrabold text-ink-950">$80.00</span>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-ink-200 px-3 py-2">
          <div className="h-3 w-4 rounded-sm bg-gradient-to-r from-ink-300 to-ink-400" />
          <span className="font-mono text-[10px] tracking-wider text-ink-700">4242 4242 4242 4242</span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-ink-950 py-2 text-center text-[10px] font-bold text-white"> Pay</div>
          <div className="rounded-lg border border-ink-200 py-2 text-center text-[10px] font-bold text-ink-700">
            G Pay
          </div>
        </div>
      </div>
    </Shell>
  );
}

function ConfirmVisual() {
  return (
    <Shell>
      <div className="flex flex-col items-center p-5 text-center">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-mint-500 text-white">
          ✓
        </span>
        <p className="mt-3 text-[12px] font-black text-ink-950">Booking confirmed</p>
        <div className="mt-3 w-full space-y-1 rounded-lg border border-ink-100 p-2.5 text-left">
          <div className="flex justify-between">
            <span className="text-[9px] text-ink-500">When</span>
            <span className="text-[9px] font-bold text-ink-900">Thu · 10:30</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[9px] text-ink-500">Paid</span>
            <span className="text-[9px] font-bold text-ink-900">$80.00</span>
          </div>
        </div>
      </div>
    </Shell>
  );
}
