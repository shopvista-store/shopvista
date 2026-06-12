"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    description: "Everything you need to start selling today.",
    features: [
      "Unlimited products",
      "WhatsApp, Telegram, Instagram orders",
      "ohp.co/your-name link",
      "Theme customization",
      "Order management",
    ],
    cta: "Start free",
    href: "/login?signup=1",
    highlight: false,
  },
  {
    name: "Studio",
    price: "$12",
    period: "/month",
    description: "For sellers ready to take it seriously.",
    features: [
      "Everything in Starter",
      "Custom domain",
      "Remove ohp branding",
      "Advanced analytics",
      "Abandoned cart recovery",
      "Priority support",
      "10 staff seats",
    ],
    cta: "Start 14-day trial",
    href: "/login?signup=1&plan=studio",
    highlight: true,
  },
  {
    name: "Scale",
    price: "$49",
    period: "/month",
    description: "For brands moving real volume.",
    features: [
      "Everything in Studio",
      "Multi-store",
      "API access",
      "Custom integrations",
      "Dedicated account manager",
      "Unlimited seats",
    ],
    cta: "Talk to sales",
    href: "/login?signup=1&plan=scale",
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-14 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Pricing"
          title="Honest pricing. No nonsense."
          subtitle="Start free. Upgrade when you outgrow it. Never pay for what you don't use."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-4xl p-8 shadow-card ${
                p.highlight
                  ? "border-2 border-brand-500 bg-gradient-to-br from-brand-50 via-white to-butter-50"
                  : "border border-ink-100 bg-white"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-pop">
                  Most popular
                </span>
              )}
              <h3 className="text-xl font-extrabold tracking-tight text-ink-900">
                {p.name}
              </h3>
              <p className="mt-1 text-sm text-ink-500">{p.description}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-5xl font-black text-ink-900">
                  {p.price}
                </span>
                <span className="text-sm font-semibold text-ink-500">{p.period}</span>
              </div>
              <ul className="mt-7 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px] text-ink-700">
                    <span
                      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                        p.highlight ? "bg-brand-500 text-white" : "bg-mint-100 text-mint-700"
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href={p.href} className="mt-8 block">
                <Button
                  variant={p.highlight ? "brand" : "outline"}
                  size="lg"
                  className="w-full"
                >
                  {p.cta}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
