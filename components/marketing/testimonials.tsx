"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { SectionHeading } from "./section-heading";

const testimonials = [
  {
    quote: "Set up my bakery in 7 minutes. Got my first WhatsApp order an hour later.",
    name: "Mia Tran",
    role: "Sugar Cloud Bakery",
    color: "from-brand-300 to-brand-500",
  },
  {
    quote: "I tried Shopify, Wix, Squarespace. ohp is the only one my mom can use.",
    name: "Diego Ramos",
    role: "Brew Lab",
    color: "from-butter-300 to-butter-500",
  },
  {
    quote: "We doubled orders in a month. The Telegram integration is unreal.",
    name: "Anna Kovač",
    role: "Glow Skincare",
    color: "from-mint-300 to-mint-500",
  },
  {
    quote: "Zero monthly fees + my own domain + gorgeous UI. Take my money.",
    name: "Jordan Park",
    role: "Threadline",
    color: "from-purple-300 to-purple-500",
  },
  {
    quote: "Customer support replies in minutes. From real humans. Wild.",
    name: "Selin Kaya",
    role: "Lush Plant Co",
    color: "from-emerald-300 to-emerald-500",
  },
  {
    quote: "Switched from Linktree. The conversion rate isn't even close.",
    name: "Owen Sato",
    role: "Tinytown Toys",
    color: "from-sky-300 to-sky-500",
  },
];

export function Testimonials() {
  return (
    <section className="bg-ink-50/60 py-14 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="The reviews are in"
          title="Sellers don't whisper. They rave."
        />
        <div className="mt-16 columns-1 gap-5 md:columns-2 lg:columns-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="mb-5 break-inside-avoid rounded-3xl border border-ink-100 bg-white p-6 shadow-card"
            >
              <div className="mb-3 flex gap-0.5 text-butter-500">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-[15px] leading-relaxed text-ink-800">"{t.quote}"</p>
              <div className="mt-4 flex items-center gap-3">
                <div
                  className={`h-9 w-9 shrink-0 rounded-full bg-gradient-to-br ${t.color}`}
                />
                <div>
                  <p className="text-sm font-bold text-ink-900">{t.name}</p>
                  <p className="text-xs text-ink-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
