"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart, useCartHydrated } from "@/lib/cart-store";
import { formatCurrency } from "@/lib/utils";
import type { DemoStore } from "@/lib/demo/data";

export function CartButton({ store }: { store: DemoStore }) {
  const hydrated = useCartHydrated();
  const allItems = useCart((s) => s.items);
  const { count, total } = React.useMemo(() => {
    const mine = allItems.filter((i) => i.storeSlug === store.slug);
    return {
      count: mine.reduce((s, i) => s + i.quantity, 0),
      total: mine.reduce((s, i) => s + i.price * i.quantity, 0),
    };
  }, [allItems, store.slug]);

  return (
    <AnimatePresence>
      {hydrated && count > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", damping: 22, stiffness: 280 }}
          className="fixed inset-x-0 bottom-4 z-30 mx-auto w-fit max-w-[calc(100%-2rem)]"
        >
          <Link href={`/${store.slug}/cart`}>
            <button
              className="flex items-center gap-3 rounded-full bg-ink-900 px-2 py-2 pr-5 text-white shadow-2xl transition hover:scale-[1.02]"
              style={{ boxShadow: "0 16px 40px -8px rgba(28,28,46,0.4)" }}
            >
              <span className="relative grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 shadow-pop">
                <ShoppingBag className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-butter-400 text-[10px] font-extrabold text-ink-900">
                  {count}
                </span>
              </span>
              <div className="text-left">
                <p className="text-[10px] font-medium text-white/60">View cart</p>
                <p className="text-sm font-extrabold">{formatCurrency(total, store.currency)}</p>
              </div>
              <span className="text-sm font-bold text-brand-300">→</span>
            </button>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
