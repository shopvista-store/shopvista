"use client";

import { motion } from "framer-motion";

export function ProductReveal() {
  return (
    <section className="relative overflow-hidden bg-white py-28 text-ink-950 sm:py-36">
      {/* Subtle gradient lift */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[1200px] -translate-x-1/2 rounded-full bg-gradient-to-b from-ink-100 to-transparent blur-3xl" />
      </div>

      <div className="container-page relative">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.3em] text-ink-400">
          Chapter 02 · The system
        </p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-balance text-center font-display font-black leading-[0.92] tracking-[-0.04em]"
          style={{ fontSize: "clamp(2.75rem, 9vw, 8rem)" }}
        >
          One link.
          <br />
          <span className="text-ink-400">Everywhere.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-8 max-w-md text-center text-base text-ink-500 sm:text-lg"
        >
          Your booking page is a URL. It works on a phone, a laptop, a story, a QR. Wherever your customer finds you, they can book.
        </motion.p>

        {/* The narrative: 3 devices, same link, different moments */}
        <div className="relative mx-auto mt-24 grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-3 lg:gap-6">
          <DeviceMoment
            kind="phone"
            timeLabel="9:14"
            caption="Customer taps the link."
            content={<PhoneContent />}
            delay={0}
          />
          <DeviceMoment
            kind="laptop"
            timeLabel="9:15"
            caption="You see the booking land."
            content={<LaptopContent />}
            delay={0.15}
          />
          <DeviceMoment
            kind="watch"
            timeLabel="9:15"
            caption="Payment confirmed. Wrist buzzes."
            content={<WatchContent />}
            delay={0.3}
          />

          {/* Flowing line connecting the devices on desktop */}
          <FlowLine />
        </div>

        {/* Three principles */}
        <div className="mx-auto mt-28 grid max-w-5xl grid-cols-1 gap-12 border-t border-ink-100 pt-16 md:grid-cols-3">
          <Principle
            num="01"
            title="It's instant."
            body="Customers book in three taps. No login, no app, no account."
          />
          <Principle
            num="02"
            title="It's paid."
            body="Card or pay-later, your account, settled the moment they confirm."
          />
          <Principle
            num="03"
            title="It's yours."
            body="Your link. Your colors. Your name on every receipt."
          />
        </div>
      </div>
    </section>
  );
}

function DeviceMoment({
  kind,
  timeLabel,
  caption,
  content,
  delay,
}: {
  kind: "phone" | "laptop" | "watch";
  timeLabel: string;
  caption: string;
  content: React.ReactNode;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 flex flex-col items-center"
    >
      <span className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-ink-400">
        {timeLabel}
      </span>
      <div className="relative">{content}</div>
      <p className="mt-6 max-w-[14rem] text-center text-sm font-medium text-ink-600">
        {caption}
      </p>
    </motion.div>
  );
}

function FlowLine() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      viewBox="0 0 1000 400"
      preserveAspectRatio="none"
    >
      <motion.path
        d="M 200 180 Q 350 100, 500 180 T 800 180"
        fill="none"
        stroke="rgba(0,0,0,0.12)"
        strokeWidth="1"
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.6, delay: 0.4 }}
      />
      {/* Animated traveling dot */}
      <motion.circle
        r="4"
        fill="black"
        initial={{ offsetDistance: "0%", opacity: 0 }}
        whileInView={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
        viewport={{ once: true }}
        transition={{ duration: 2, delay: 1.2 }}
        style={{
          offsetPath: 'path("M 200 180 Q 350 100, 500 180 T 800 180")',
        }}
      />
    </svg>
  );
}

function Principle({ num, title, body }: { num: string; title: string; body: string }) {
  return (
    <div>
      <span className="font-mono text-xs font-bold text-ink-400">{num}</span>
      <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-ink-950">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{body}</p>
    </div>
  );
}

/* --- Stylized device renders --- */

function PhoneContent() {
  return (
    <div
      className="relative h-[400px] w-[200px] rounded-[2rem] bg-black p-2 ring-1 ring-ink-900/10"
      style={{ boxShadow: "0 40px 80px -20px rgba(0,0,0,0.35)" }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-white">
        <div className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
        <div className="flex h-full flex-col p-4 pt-6">
          <p className="font-mono text-[9px] tracking-tight text-ink-400">ohp.co/atelier</p>
          <div className="mt-3 flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-ink-950" />
            <div>
              <p className="text-xs font-extrabold tracking-tight text-ink-950">Atelier</p>
              <p className="text-[9px] text-ink-500">Studio · Brooklyn</p>
            </div>
          </div>
          <p className="mt-4 font-display text-[15px] font-black leading-tight tracking-tight text-ink-950">
            Choose a time
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {["9:00", "9:30", "10:00", "10:30", "11:00", "11:30"].map((t, i) => (
              <button
                key={t}
                className={`rounded-md py-1.5 text-[10px] font-semibold ${
                  i === 3
                    ? "bg-ink-950 text-white"
                    : "border border-ink-100 text-ink-700"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="mt-auto rounded-xl bg-ink-950 px-3 py-2 text-center">
            <p className="text-[10px] font-bold text-white">Book · $80</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LaptopContent() {
  return (
    <div className="relative">
      <div
        className="w-[340px] overflow-hidden rounded-t-2xl bg-black p-2 ring-1 ring-ink-900/10"
        style={{ boxShadow: "0 40px 80px -20px rgba(0,0,0,0.35)" }}
      >
        <div className="overflow-hidden rounded-t-xl bg-white">
          <div className="flex items-center gap-1 border-b border-ink-100 px-3 py-1.5">
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-ink-200" />
              <span className="h-1.5 w-1.5 rounded-full bg-ink-200" />
              <span className="h-1.5 w-1.5 rounded-full bg-ink-200" />
            </div>
            <span className="ml-2 font-mono text-[8px] text-ink-400">ohp.co/atelier · admin</span>
          </div>
          <div className="space-y-2 p-3">
            <p className="text-[10px] font-bold text-ink-950">New booking</p>
            <div className="rounded-lg border border-ink-100 bg-white p-2">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-ink-100" />
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-ink-950">Elena Park</p>
                  <p className="text-[9px] text-ink-500">60-min consult · 10:30</p>
                </div>
                <span className="rounded-full bg-mint-100 px-1.5 py-0.5 text-[8px] font-bold text-mint-700">
                  $80
                </span>
              </div>
            </div>
            <p className="text-[10px] font-bold text-ink-950">Today's calendar</p>
            <div className="space-y-1">
              {["09:00 — Booked", "10:30 — Elena P.", "13:00 — Marcus C.", "16:15 — Open"].map((line, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-1.5 rounded px-1.5 py-1 text-[9px] ${
                    i === 1 ? "bg-ink-950 text-white" : "bg-ink-50 text-ink-700"
                  }`}
                >
                  <span className={`h-1 w-1 rounded-full ${i === 1 ? "bg-white" : "bg-ink-400"}`} />
                  <span className="font-mono">{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Laptop base */}
      <div className="mx-auto h-1.5 w-[360px] rounded-b-xl bg-gradient-to-b from-ink-300 to-ink-200" />
      <div className="mx-auto -mt-px h-0.5 w-[100px] rounded-b-full bg-ink-200" />
    </div>
  );
}

function WatchContent() {
  return (
    <div
      className="relative h-[200px] w-[160px] rounded-[2.5rem] bg-black p-2.5 ring-1 ring-ink-900/10"
      style={{ boxShadow: "0 40px 80px -20px rgba(0,0,0,0.35)" }}
    >
      {/* Crown */}
      <div className="absolute right-[-3px] top-12 h-7 w-[5px] rounded-r-md bg-ink-700" />
      <div className="absolute right-[-3px] top-24 h-5 w-[5px] rounded-r-md bg-ink-700" />

      <div className="flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-black p-3 text-white">
        <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/40">
          9:15 AM
        </p>
        <div className="mt-3 grid h-12 w-12 place-items-center rounded-full bg-mint-500/15 ring-1 ring-inset ring-mint-400/30">
          <span className="text-mint-300 text-xl">✓</span>
        </div>
        <p className="mt-3 text-center text-[11px] font-bold leading-tight">
          $80 received
          <br />
          <span className="font-medium text-white/60">from Elena P.</span>
        </p>
      </div>
    </div>
  );
}
