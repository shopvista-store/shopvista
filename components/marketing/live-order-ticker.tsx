"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";

const ORDERS = [
  { who: "Mia in Lisbon", item: "matcha latte ×2", flag: "🇵🇹" },
  { who: "Diego in Bogotá", item: "cookie 12-pack", flag: "🇨🇴" },
  { who: "Anna in Berlin", item: "cold brew float", flag: "🇩🇪" },
  { who: "Owen in Tokyo", item: "tiramisu slice", flag: "🇯🇵" },
  { who: "Selin in Istanbul", item: "strawberry mochi", flag: "🇹🇷" },
  { who: "Jordan in NYC", item: "yuzu sparkling", flag: "🇺🇸" },
  { who: "Priya in Mumbai", item: "espresso cookie", flag: "🇮🇳" },
];

export function LiveOrderTicker() {
  const [idx, setIdx] = React.useState(0);

  React.useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % ORDERS.length), 2800);
    return () => clearInterval(t);
  }, []);

  const order = ORDERS[idx];

  return (
    <div className="flex items-center gap-2.5 rounded-full border border-ink-200/70 bg-white/80 py-1.5 pl-1.5 pr-4 shadow-soft backdrop-blur">
      <span className="relative grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-mint-400 to-mint-600 text-xs shadow-pop">
        <span className="absolute inset-0 animate-ping rounded-full bg-mint-400 opacity-60" />
        <span className="relative h-2 w-2 rounded-full bg-white" />
      </span>
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="overflow-hidden text-xs leading-tight"
        >
          <p className="font-bold text-ink-900">
            {order.flag} {order.who}
          </p>
          <p className="font-medium text-ink-500">just bought {order.item}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
