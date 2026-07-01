"use client";

import * as React from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  storeSlug: string;
  name: string;
  price: number;
  emoji: string;
  gradient: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: (storeSlug?: string) => void;
  itemsByStore: (storeSlug: string) => CartItem[];
  countByStore: (storeSlug: string) => number;
  totalByStore: (storeSlug: string) => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (item, qty = 1) =>
        set((s) => {
          const existing = s.items.find((i) => i.id === item.id && i.storeSlug === item.storeSlug);
          if (existing) {
            return {
              items: s.items.map((i) =>
                i === existing ? { ...i, quantity: i.quantity + qty } : i
              ),
            };
          }
          return { items: [...s.items, { ...item, quantity: qty }] };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      setQty: (id, qty) =>
        set((s) => ({
          items:
            qty <= 0
              ? s.items.filter((i) => i.id !== id)
              : s.items.map((i) => (i.id === id ? { ...i, quantity: qty } : i)),
        })),
      clear: (storeSlug) =>
        set((s) => ({
          items: storeSlug ? s.items.filter((i) => i.storeSlug !== storeSlug) : [],
        })),
      itemsByStore: (storeSlug) => get().items.filter((i) => i.storeSlug === storeSlug),
      countByStore: (storeSlug) =>
        get()
          .items.filter((i) => i.storeSlug === storeSlug)
          .reduce((s, i) => s + i.quantity, 0),
      totalByStore: (storeSlug) =>
        get()
          .items.filter((i) => i.storeSlug === storeSlug)
          .reduce((s, i) => s + i.price * i.quantity, 0),
    }),
    { name: "ohp-cart" }
  )
);

/**
 * SSR-safe hydration flag for any component that reads persisted cart state.
 * On the first render (server + initial client) returns false → render an empty
 * fallback. After the client hydrates and zustand-persist rehydrates from
 * localStorage, returns true and the real cart shows. Prevents hydration mismatch.
 */
export function useCartHydrated(): boolean {
  const [hydrated, setHydrated] = React.useState(false);
  React.useEffect(() => {
    // zustand-persist exposes a hasHydrated() helper.
    setHydrated(useCart.persist.hasHydrated());
    const unsub = useCart.persist.onFinishHydration(() => setHydrated(true));
    return unsub;
  }, []);
  return hydrated;
}
