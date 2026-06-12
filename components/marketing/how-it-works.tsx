"use client";

import { motion } from "framer-motion";

const steps = [
  {
    n: "1",
    title: "Create your page",
    body: "Add your products or services, prices, and a photo. Pick a color. Done in under a minute.",
    emoji: "🎨",
  },
  {
    n: "2",
    title: "Share your link",
    body: "Drop it in your bio, your stories, your WhatsApp. Customers tap and start ordering.",
    emoji: "🔗",
  },
  {
    n: "3",
    title: "Get paid",
    body: "Orders and bookings roll in, payments land in your account, you focus on the work.",
    emoji: "💸",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-ink-50/60 py-16 sm:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Stupidly simple
          </span>
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-ink-900 sm:text-5xl">
            Live in three steps.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-3xl border border-ink-100 bg-white p-7 shadow-soft"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500 text-sm font-black text-white shadow-pop">
                  {s.n}
                </span>
                <span className="text-3xl">{s.emoji}</span>
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-ink-900">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
