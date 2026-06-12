"use client";

import { motion } from "framer-motion";
import { Store, CalendarCheck, Wallet } from "lucide-react";

const features = [
  {
    icon: Store,
    title: "Build your store in minutes",
    body: "Add products or services, snap a photo, set a price. Your page looks great instantly — no design skills needed.",
    tint: "bg-brand-50",
    iconBg: "bg-brand-500",
    accent: "text-brand-700",
  },
  {
    icon: CalendarCheck,
    title: "Take orders & bookings",
    body: "Customers order or book in a few taps. Everything lands in one tidy dashboard — no more messy DMs and spreadsheets.",
    tint: "bg-butter-50",
    iconBg: "bg-butter-400",
    accent: "text-butter-700",
  },
  {
    icon: Wallet,
    title: "Get paid, your way",
    body: "Card, Apple Pay, cash on delivery — money lands in your account the moment a customer checks out.",
    tint: "bg-sky-50",
    iconBg: "bg-sky-500",
    accent: "text-sky-700",
  },
];

export function Features() {
  return (
    <section id="features" className="py-16 sm:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Everything you need
          </span>
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-ink-900 sm:text-5xl">
            Run your whole business
            <br className="hidden sm:block" /> from one link.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-3xl border border-ink-100 ${f.tint} p-7 transition hover:-translate-y-1 hover:shadow-card`}
            >
              <div className={`grid h-12 w-12 place-items-center rounded-2xl ${f.iconBg} text-white shadow-soft`}>
                <f.icon className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-ink-900">{f.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
