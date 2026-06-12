"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StorePhone } from "./store-phone";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="container-page relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-brand-500 opacity-70" />
                <span className="relative h-full w-full rounded-full bg-brand-500" />
              </span>
              Free forever · No code needed
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-balance font-display text-[2.75rem] font-black leading-[1.04] tracking-[-0.025em] text-ink-900 sm:text-6xl lg:text-[4rem]"
            >
              Sell anything,
              <br />
              from{" "}
              <span className="relative inline-block text-brand-600">
                one link
                <Squiggle />
              </span>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mx-auto mt-5 max-w-md text-pretty text-lg leading-relaxed text-ink-600 lg:mx-0"
            >
              Build a beautiful store, take orders and bookings, and get paid — all from a single link you share anywhere.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start lg:justify-start"
            >
              <Link href="/login?signup=1" className="w-full sm:w-auto">
                <Button
                  variant="brand"
                  size="lg"
                  className="w-full sm:w-auto"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Start free
                </Button>
              </Link>
              <Link href="#stores" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  See examples
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-7 flex items-center justify-center gap-3 lg:justify-start"
            >
              <div className="flex -space-x-2">
                {[
                  "from-brand-300 to-brand-500",
                  "from-butter-300 to-butter-500",
                  "from-sky-300 to-sky-500",
                  "from-rose-300 to-rose-500",
                ].map((g, i) => (
                  <div key={i} className={`h-8 w-8 rounded-full bg-gradient-to-br ${g} ring-2 ring-white`} />
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-0.5 text-butter-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs font-semibold text-ink-600">
                  Loved by <span className="text-ink-900">12,400+</span> sellers
                </p>
              </div>
            </motion.div>
          </div>

          {/* Phone storefront */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            <StorePhone />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Squiggle() {
  return (
    <svg
      className="absolute -bottom-1.5 left-0 w-full text-brand-300"
      viewBox="0 0 120 10"
      fill="none"
      preserveAspectRatio="none"
    >
      <motion.path
        d="M2 7 C 30 2, 90 2, 118 7"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.6 }}
      />
    </svg>
  );
}
