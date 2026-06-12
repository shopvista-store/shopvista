"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import * as React from "react";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const items = [
  {
    q: "Do I really pay nothing on the free plan?",
    a: "Yes. Unlimited products, unlimited orders, unlimited customers. The only paid features are vanity ones — custom domain, removing our tiny branding, advanced analytics.",
  },
  {
    q: "How do I receive payments?",
    a: "Connect Stripe or PayPal in two clicks. Prefer cash on delivery or bank transfer? Toggle them on. Mix and match — your customers pick at checkout.",
  },
  {
    q: "Does it really work on WhatsApp?",
    a: "When a customer hits checkout, we generate a perfectly formatted order message and open WhatsApp or Telegram. You reply, confirm, ship. Order details live in your dashboard either way.",
  },
  {
    q: "Can I use my own domain?",
    a: "On Studio and above, yes — point a CNAME and we handle SSL automatically. On Starter, you get ohp.co/your-name.",
  },
  {
    q: "Is my data safe?",
    a: "Encrypted at rest and in transit. We're GDPR-compliant, never sell your data, and you can export everything to CSV in one click. Always.",
  },
  {
    q: "Can I migrate from Shopify / Wix / Linktree?",
    a: "Yep. Drop us a CSV or your old URL — our migration tool pulls products, images, and prices over in minutes.",
  },
];

export function FAQ() {
  const [open, setOpen] = React.useState<number | null>(0);

  return (
    <section id="faq" className="py-14 sm:py-20">
      <div className="container-page max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Quick answers to the obvious questions" />

        <div className="mt-12 divide-y divide-ink-100 rounded-3xl border border-ink-100 bg-white shadow-card">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-ink-50/50"
                >
                  <span className="text-[17px] font-bold text-ink-900">{item.q}</span>
                  <span
                    className={cn(
                      "grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink-100 transition-transform duration-300",
                      isOpen && "rotate-45 bg-brand-500 text-white"
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-[15px] leading-relaxed text-ink-600">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
