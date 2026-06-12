"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="container-page py-12 sm:py-16">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 px-6 py-16 text-center sm:px-12 sm:py-24">
        {/* Friendly decoration */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-butter-300/20 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-xl"
        >
          <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-5xl">
            Your store, live in 60 seconds.
          </h2>
          <p className="mt-4 text-base text-white/85 sm:text-lg">
            Free forever. No credit card. No code. Just start selling.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/login?signup=1" className="w-full sm:w-auto">
              <Button
                variant="secondary"
                size="lg"
                className="w-full bg-white text-brand-700 hover:bg-ink-50 sm:w-auto"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Start free
              </Button>
            </Link>
            <span className="text-sm font-medium text-white/75">Set up in under a minute</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
