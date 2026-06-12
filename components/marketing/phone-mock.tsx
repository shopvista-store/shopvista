"use client";

import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";

const products = [
  {
    name: "Matcha Cloud Latte",
    price: "$6.50",
    color: "from-mint-200 to-mint-400",
    emoji: "🍵",
  },
  {
    name: "Strawberry Mochi",
    price: "$4.00",
    color: "from-brand-200 to-brand-400",
    emoji: "🍓",
  },
  {
    name: "Brown Butter Cookie",
    price: "$3.50",
    color: "from-butter-200 to-butter-400",
    emoji: "🍪",
  },
  {
    name: "Cold Brew Float",
    price: "$5.50",
    color: "from-purple-200 to-purple-400",
    emoji: "🧋",
  },
];

export function PhoneMock() {
  return (
    <div className="relative">
      {/* Floating decorations */}
      <motion.div
        className="absolute -left-10 top-12 z-20 rounded-2xl bg-white p-3 shadow-card"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-mint-100 text-mint-700">
            <ShoppingBag className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-ink-900">New order!</p>
            <p className="text-[10px] text-ink-500">+$12.50</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute -right-6 top-40 z-20 rounded-2xl bg-white p-3 shadow-card"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <div className="flex items-center gap-1.5">
          <Heart className="h-4 w-4 fill-brand-500 text-brand-500" />
          <span className="text-xs font-bold text-ink-900">+24 fans</span>
        </div>
      </motion.div>

      <motion.div
        className="absolute -bottom-6 -left-6 z-20 rounded-2xl bg-gradient-to-br from-butter-300 to-butter-500 p-3 shadow-pop"
        animate={{ rotate: [-3, 3, -3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3 w-3 fill-white text-white" />
          ))}
          <span className="ml-1 text-xs font-bold text-white">4.9</span>
        </div>
      </motion.div>

      {/* Phone frame */}
      <div className="relative h-[620px] w-[300px] rounded-[3rem] border-[10px] border-ink-900 bg-ink-900 shadow-2xl">
        <div className="absolute left-1/2 top-2 z-30 h-6 w-24 -translate-x-1/2 rounded-full bg-ink-900" />
        <div className="relative h-full w-full overflow-hidden rounded-[2.2rem] bg-gradient-to-br from-brand-50 via-white to-butter-50">
          {/* Store header */}
          <div className="relative h-32 bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 px-5 pt-10">
            <p className="text-[10px] font-bold uppercase tracking-wider text-white/70">
              @sugarcloud
            </p>
            <h3 className="text-lg font-extrabold text-white">Sugar Cloud Bakery</h3>
          </div>
          <div className="absolute left-5 top-24 z-10 grid h-16 w-16 place-items-center rounded-2xl border-4 border-white bg-gradient-to-br from-butter-300 to-brand-400 text-2xl shadow-lg">
            🧁
          </div>

          {/* Products */}
          <div className="px-4 pt-12">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-bold text-ink-900">Today's drops</h4>
              <span className="text-[10px] font-semibold text-brand-600">See all →</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {products.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="rounded-2xl bg-white p-2.5 shadow-soft"
                >
                  <div
                    className={`grid h-20 w-full place-items-center rounded-xl bg-gradient-to-br ${p.color} text-3xl`}
                  >
                    {p.emoji}
                  </div>
                  <p className="mt-2 line-clamp-1 text-[10px] font-bold text-ink-900">
                    {p.name}
                  </p>
                  <div className="mt-0.5 flex items-center justify-between">
                    <span className="text-[10px] font-extrabold text-brand-600">
                      {p.price}
                    </span>
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-ink-900 text-[10px] font-bold text-white">
                      +
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-ink-900 px-4 py-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] font-medium text-white/60">3 items · Cart</p>
                <p className="text-sm font-extrabold text-white">$18.50</p>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 px-3 py-1.5 text-[10px] font-bold text-white">
                Checkout →
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
