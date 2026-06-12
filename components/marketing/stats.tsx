"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "12,400+", label: "Active stores" },
  { value: "$8.2M", label: "Processed last month" },
  { value: "60 sec", label: "Average setup time" },
  { value: "4.9 ★", label: "On the app stores" },
];

export function Stats() {
  return (
    <section className="container-page py-12">
      <div className="relative overflow-hidden rounded-4xl bg-ink-900 p-8 sm:p-12">
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-butter-400/20 blur-3xl" />
        <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="font-display text-4xl font-black text-white sm:text-5xl">
                {s.value}
              </div>
              <div className="mt-1 text-sm font-medium text-white/60">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
