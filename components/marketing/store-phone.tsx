"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Heart, Star } from "lucide-react";

const products = [
  { name: "Matcha Latte", price: "$6.50", emoji: "🍵", grad: "from-brand-200 to-brand-400" },
  { name: "Strawberry Mochi", price: "$4.00", emoji: "🍓", grad: "from-rose-200 to-rose-400" },
  { name: "Butter Cookie", price: "$3.50", emoji: "🍪", grad: "from-butter-200 to-butter-400" },
  { name: "Cold Brew", price: "$5.50", emoji: "🧋", grad: "from-sky-200 to-sky-400" },
];

export function StorePhone() {
  return (
    <div className="relative">
      {/* Floating: new order */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-6 top-16 z-20 rounded-2xl border border-ink-100 bg-white p-3 shadow-card sm:-left-10"
      >
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-100 text-brand-600">
            <ShoppingBag className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold text-ink-900">New order!</p>
            <p className="text-[10px] text-ink-500">+$12.50</p>
          </div>
        </div>
      </motion.div>

      {/* Floating: rating */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        className="absolute -right-4 top-44 z-20 rounded-2xl border border-ink-100 bg-white p-3 shadow-card sm:-right-6"
      >
        <div className="flex items-center gap-1.5">
          <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
          <span className="text-xs font-bold text-ink-900">+24 fans</span>
        </div>
      </motion.div>

      {/* Floating: paid */}
      <motion.div
        animate={{ rotate: [-3, 3, -3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-4 left-2 z-20 rounded-2xl bg-brand-500 px-3 py-2 shadow-pop"
      >
        <div className="flex items-center gap-1.5 text-white">
          <Star className="h-3.5 w-3.5 fill-white" />
          <span className="text-xs font-bold">Paid instantly</span>
        </div>
      </motion.div>

      {/* Phone */}
      <div className="relative h-[560px] w-[280px] rounded-[2.75rem] border-[10px] border-ink-900 bg-ink-900 shadow-2xl">
        <div className="absolute left-1/2 top-2.5 z-30 h-5 w-24 -translate-x-1/2 rounded-full bg-ink-900" />
        <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-ink-50">
          {/* Store header */}
          <div className="relative h-28 bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 px-5 pt-9">
            <p className="text-[10px] font-bold uppercase tracking-wider text-white/70">
              @sugarcloud
            </p>
            <h3 className="text-lg font-extrabold text-white">Sugar Cloud</h3>
          </div>
          <div className="absolute left-5 top-[5.25rem] z-10 grid h-14 w-14 place-items-center rounded-2xl border-4 border-white bg-gradient-to-br from-butter-300 to-rose-400 text-2xl shadow-lg">
            🧁
          </div>

          {/* Products */}
          <div className="px-4 pt-10">
            <div className="mb-2.5 flex items-center justify-between">
              <h4 className="text-sm font-bold text-ink-900">Popular today</h4>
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
                  <div className={`grid h-[68px] w-full place-items-center rounded-xl bg-gradient-to-br ${p.grad} text-3xl`}>
                    {p.emoji}
                  </div>
                  <p className="mt-2 line-clamp-1 text-[11px] font-bold text-ink-900">{p.name}</p>
                  <div className="mt-0.5 flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-brand-600">{p.price}</span>
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-500 text-xs font-bold text-white">
                      +
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Checkout bar */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-ink-900 px-4 py-3">
            <div>
              <p className="text-[9px] font-medium text-white/60">3 items</p>
              <p className="text-sm font-extrabold text-white">$18.50</p>
            </div>
            <div className="rounded-xl bg-brand-500 px-3.5 py-1.5 text-[11px] font-bold text-white">
              Checkout →
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
