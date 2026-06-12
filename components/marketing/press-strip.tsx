"use client";

import { motion } from "framer-motion";

const press = [
  "TechCrunch",
  "Product Hunt",
  "The Verge",
  "Wired",
  "Forbes",
  "Fast Company",
  "Vogue Business",
];

export function PressStrip() {
  return (
    <section className="container-page py-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-ink-100 bg-white/60 px-6 py-6 backdrop-blur"
      >
        <p className="mb-5 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-ink-500">
          As featured in
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {press.map((p) => (
            <span
              key={p}
              className="font-display text-xl font-black tracking-tight text-ink-400 transition hover:text-ink-700 sm:text-2xl"
            >
              {p}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
