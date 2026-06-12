"use client";

import { motion } from "framer-motion";

const stories = [
  {
    number: "4×",
    unit: "more bookings",
    quote: "We stopped chasing DMs in week one. The link did the chasing.",
    by: "Maya Okafor",
    role: "Founder, Atelier Studio",
  },
  {
    number: "0",
    unit: "missed payments",
    quote: "Money lands before we even pull the espresso shot.",
    by: "Théo Laurent",
    role: "Lumen Coffee, Paris",
  },
  {
    number: "92%",
    unit: "show-up rate",
    quote: "Confirmations actually arrive. Reminders actually work. Wild.",
    by: "Iris Vance",
    role: "Halcyon Yoga, Berlin",
  },
];

export function Outcomes() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-black py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[1200px] -translate-x-1/2 rounded-full bg-white/[0.03] blur-3xl" />
      </div>

      <div className="container-page relative">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.3em] text-white/30">
          Chapter 03 · The proof
        </p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
          className="mt-4 text-balance text-center font-display text-3xl font-black leading-tight tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl"
        >
          The results speak for themselves.
        </motion.h2>

        <div className="mx-auto mt-16 max-w-5xl space-y-16">
          {stories.map((s, i) => (
            <Story key={s.by} story={s} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>

      <div className="container-page relative mt-28">
        <div className="border-t border-white/10 pt-10 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">
            Aggregate · last 30 days
          </p>
          <div className="mt-5 grid grid-cols-2 gap-y-8 sm:grid-cols-4">
            {[
              { v: "1.2M", l: "bookings" },
              { v: "$8.2M", l: "processed" },
              { v: "187", l: "countries" },
              { v: "99.99%", l: "uptime" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <p
                  className="font-display font-black tabular-nums text-white"
                  style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
                >
                  {s.v}
                </p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
                  {s.l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Story({ story, reverse }: { story: (typeof stories)[number]; reverse: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-16 ${
        reverse ? "md:[direction:rtl]" : ""
      }`}
    >
      <div className="md:col-span-5 md:[direction:ltr]">
        <p
          className="font-display font-black leading-[0.85] tracking-[-0.04em] text-white"
          style={{ fontSize: "clamp(3.5rem, 9vw, 6.5rem)" }}
        >
          {story.number}
        </p>
        <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.25em] text-white/50">
          {story.unit}
        </p>
      </div>
      <div className="md:col-span-7 md:[direction:ltr]">
        <p className="font-display text-xl font-medium leading-snug tracking-tight text-white sm:text-2xl md:text-[1.75rem]">
          "{story.quote}"
        </p>
        <div className="mt-6 flex items-center gap-3">
          <span className="h-px w-8 bg-white/30" />
          <div>
            <p className="text-sm font-bold text-white">{story.by}</p>
            <p className="text-xs text-white/50">{story.role}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
