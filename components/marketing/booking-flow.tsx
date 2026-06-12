"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, Check, Lock, Calendar, Bell } from "lucide-react";

/**
 * The hero product visual: three real screens of the booking experience,
 * connected to tell the story  visit → book → pay → confirmed.
 * Product-focused, Stripe/Linear flavored. No abstract decoration.
 */
export function BookingFlow() {
  return (
    <div id="showcase" className="relative">
      {/* Soft platform glow under the screens */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-1/4 -z-0">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-[3rem] bg-white/[0.04] blur-2xl" />
      </div>

      {/* Step rail */}
      <div className="relative mx-auto mb-8 hidden max-w-4xl grid-cols-3 gap-4 sm:grid">
        <StepLabel n="01" label="Customer visits your link" />
        <StepLabel n="02" label="Books & pays in seconds" />
        <StepLabel n="03" label="Everyone gets confirmation" />
      </div>

      {/* Screens */}
      <div className="relative mx-auto flex max-w-4xl flex-col items-center justify-center gap-5 sm:flex-row sm:items-stretch sm:gap-3">
        <Screen delay={0.1}>
          <BookingScreen />
        </Screen>

        <Connector />

        <Screen delay={0.25} elevated>
          <PaymentScreen />
        </Screen>

        <Connector />

        <Screen delay={0.4}>
          <ConfirmationScreen />
        </Screen>

        {/* Floating live notification */}
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          className="absolute -right-2 -top-6 z-20 hidden items-center gap-2.5 rounded-xl border border-white/10 bg-[#111] px-3 py-2 shadow-xl backdrop-blur lg:flex"
          style={{ boxShadow: "0 12px 40px -8px rgba(0,0,0,0.8)" }}
        >
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-mint-500/15 text-mint-400">
            <Bell className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[11px] font-bold text-white">New booking · $80</p>
            <p className="text-[10px] text-white/50">Elena P. · 10:30 AM</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          className="absolute -bottom-5 -left-2 z-20 hidden items-center gap-2.5 rounded-xl border border-white/10 bg-[#111] px-3 py-2 shadow-xl backdrop-blur lg:flex"
          style={{ boxShadow: "0 12px 40px -8px rgba(0,0,0,0.8)" }}
        >
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/[0.06] text-white">
            <Calendar className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[11px] font-bold text-white">Added to calendar</p>
            <p className="text-[10px] text-white/50">Reminder set · 24h before</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function StepLabel({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/15 font-mono text-[10px] font-bold text-white/70">
        {n}
      </span>
      <span className="text-xs font-semibold text-white/60">{label}</span>
    </div>
  );
}

function Screen({
  children,
  delay,
  elevated,
}: {
  children: React.ReactNode;
  delay: number;
  elevated?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`relative w-[230px] shrink-0 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0d0d0d] p-2 ${
        elevated ? "sm:-translate-y-3" : ""
      }`}
      style={{
        boxShadow: elevated
          ? "0 40px 80px -24px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.04)"
          : "0 30px 60px -24px rgba(0,0,0,0.8)",
      }}
    >
      <div className="overflow-hidden rounded-[1.35rem] bg-white">{children}</div>
    </motion.div>
  );
}

function Connector() {
  return (
    <>
      {/* Desktop: arrow right */}
      <div className="relative hidden w-8 shrink-0 items-center justify-center sm:flex">
        <motion.span
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.4 }}
          className="grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/70"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </motion.span>
      </div>
      {/* Mobile: arrow down */}
      <div className="flex h-6 items-center justify-center sm:hidden">
        <span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/70">
          <ArrowDown className="h-3.5 w-3.5" />
        </span>
      </div>
    </>
  );
}

/* ---------- Screen 1: Booking page ---------- */
function BookingScreen() {
  return (
    <div className="flex h-[420px] flex-col p-4">
      <p className="font-mono text-[9px] tracking-tight text-ink-400">ohp.co/atelier</p>
      <div className="mt-3 flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-ink-950 text-xs font-black text-white">
          A
        </div>
        <div>
          <p className="text-[13px] font-extrabold tracking-tight text-ink-950">Atelier Studio</p>
          <p className="text-[10px] text-ink-500">Hair · Brooklyn</p>
        </div>
      </div>

      <p className="mt-5 text-[11px] font-bold text-ink-950">Pick a time · Thu, May 30</p>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {["9:00", "9:30", "10:00", "10:30", "11:00", "11:30"].map((t, i) => (
          <div
            key={t}
            className={`rounded-lg py-1.5 text-center text-[10px] font-semibold ${
              i === 3
                ? "bg-ink-950 text-white"
                : "border border-ink-100 text-ink-700"
            }`}
          >
            {t}
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-ink-100 p-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-ink-700">Cut & style</span>
          <span className="text-[11px] font-extrabold text-ink-950">$80</span>
        </div>
        <p className="mt-0.5 text-[9px] text-ink-400">60 min · with Maya</p>
      </div>

      <motion.div
        className="mt-auto rounded-xl bg-ink-950 py-2.5 text-center"
        animate={{ boxShadow: ["0 0 0 0 rgba(0,0,0,0)", "0 0 0 4px rgba(0,0,0,0.06)", "0 0 0 0 rgba(0,0,0,0)"] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      >
        <span className="text-[11px] font-bold text-white">Continue · 10:30</span>
      </motion.div>
    </div>
  );
}

/* ---------- Screen 2: Payment ---------- */
function PaymentScreen() {
  return (
    <div className="flex h-[420px] flex-col p-4">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold text-ink-950">Payment</p>
        <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-ink-400">
          <Lock className="h-2.5 w-2.5" /> Secure
        </span>
      </div>

      {/* Order line */}
      <div className="mt-3 rounded-xl bg-ink-50 p-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-ink-600">Cut & style · 10:30</span>
          <span className="text-[11px] font-extrabold text-ink-950">$80.00</span>
        </div>
      </div>

      {/* Card field */}
      <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-ink-400">Card</p>
      <div className="mt-1.5 space-y-1.5">
        <div className="flex items-center gap-2 rounded-lg border border-ink-200 px-2.5 py-2">
          <div className="h-3 w-4 rounded-sm bg-gradient-to-r from-ink-300 to-ink-400" />
          <span className="font-mono text-[10px] tracking-wider text-ink-700">4242 4242 4242 4242</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="rounded-lg border border-ink-200 px-2.5 py-2 font-mono text-[10px] text-ink-700">
            05 / 28
          </div>
          <div className="rounded-lg border border-ink-200 px-2.5 py-2 font-mono text-[10px] text-ink-700">
            • • •
          </div>
        </div>
      </div>

      {/* Apple/Google pay hint */}
      <div className="mt-3 flex items-center gap-1.5">
        <div className="h-px flex-1 bg-ink-100" />
        <span className="text-[8px] uppercase tracking-wider text-ink-400">or</span>
        <div className="h-px flex-1 bg-ink-100" />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        <div className="rounded-lg bg-ink-950 py-1.5 text-center text-[9px] font-bold text-white"> Pay</div>
        <div className="rounded-lg border border-ink-200 py-1.5 text-center text-[9px] font-bold text-ink-700">G Pay</div>
      </div>

      <motion.div
        className="mt-auto flex items-center justify-center gap-1.5 rounded-xl bg-ink-950 py-2.5"
        animate={{ boxShadow: ["0 0 0 0 rgba(0,0,0,0)", "0 0 0 4px rgba(0,0,0,0.06)", "0 0 0 0 rgba(0,0,0,0)"] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.4 }}
      >
        <Lock className="h-3 w-3 text-white" />
        <span className="text-[11px] font-bold text-white">Pay $80.00</span>
      </motion.div>
    </div>
  );
}

/* ---------- Screen 3: Confirmation ---------- */
function ConfirmationScreen() {
  return (
    <div className="flex h-[420px] flex-col items-center p-4 pt-8 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.9, type: "spring", damping: 12 }}
        className="grid h-16 w-16 place-items-center rounded-full bg-mint-100"
      >
        <span className="grid h-11 w-11 place-items-center rounded-full bg-mint-500 text-white">
          <Check className="h-6 w-6" strokeWidth={3} />
        </span>
      </motion.div>

      <p className="mt-5 font-display text-base font-black tracking-tight text-ink-950">
        You're booked!
      </p>
      <p className="mt-1 text-[11px] text-ink-500">
        Confirmation sent to your phone
      </p>

      {/* Receipt */}
      <div className="mt-5 w-full rounded-xl border border-ink-100 p-3 text-left">
        <div className="flex items-center justify-between border-b border-ink-100 pb-2">
          <span className="text-[10px] font-bold text-ink-950">Atelier Studio</span>
          <span className="rounded-full bg-mint-100 px-1.5 py-0.5 text-[8px] font-bold text-mint-700">
            Paid
          </span>
        </div>
        <div className="space-y-1.5 pt-2">
          <Row k="Service" v="Cut & style" />
          <Row k="When" v="Thu · 10:30 AM" />
          <Row k="With" v="Maya" />
          <Row k="Paid" v="$80.00" bold />
        </div>
      </div>

      <div className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-ink-200 py-2">
        <Calendar className="h-3 w-3 text-ink-700" />
        <span className="text-[10px] font-bold text-ink-700">Add to calendar</span>
      </div>
    </div>
  );
}

function Row({ k, v, bold }: { k: string; v: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[10px] text-ink-500">{k}</span>
      <span className={`text-[10px] ${bold ? "font-extrabold text-ink-950" : "font-semibold text-ink-700"}`}>
        {v}
      </span>
    </div>
  );
}
