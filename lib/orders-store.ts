"use client";

import * as React from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface SavedOrderItem {
  productId?: string;
  name: string;
  price: number;
  quantity: number;
  emoji?: string;
}

export interface SavedOrder {
  id: string;
  storeSlug: string;
  storeId: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  address: string;
  city: string;
  zip: string;
  notes?: string;
  items: SavedOrderItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  currency: string;
  status: OrderStatus;
  createdAt: string;
}

interface OrdersState {
  orders: SavedOrder[];
  add: (o: Omit<SavedOrder, "id" | "orderNumber" | "createdAt" | "status">) => SavedOrder;
  setStatus: (id: string, status: OrderStatus) => void;
  remove: (id: string) => void;
  clear: () => void;
}

function nextOrderNumber(existing: SavedOrder[]): string {
  const nums = existing
    .map((o) => parseInt(o.orderNumber.replace(/[^0-9]/g, ""), 10))
    .filter((n) => !Number.isNaN(n));
  const max = nums.length ? Math.max(...nums) : 1042;
  return `#${max + 1}`;
}

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      add: (input) => {
        let created!: SavedOrder;
        set((s) => {
          const orderNumber = nextOrderNumber(s.orders);
          created = {
            ...input,
            id: `ord_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
            orderNumber,
            createdAt: new Date().toISOString(),
            status: "pending",
          };
          return { orders: [created, ...s.orders] };
        });
        return created;
      },
      setStatus: (id, status) =>
        set((s) => ({
          orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)),
        })),
      remove: (id) =>
        set((s) => ({ orders: s.orders.filter((o) => o.id !== id) })),
      clear: () => set({ orders: [] }),
    }),
    { name: "ohp-orders" }
  )
);

/** SSR-safe hydration flag — same pattern as cart-store. */
export function useOrdersHydrated(): boolean {
  const [hydrated, setHydrated] = React.useState(false);
  React.useEffect(() => {
    setHydrated(useOrders.persist.hasHydrated());
    const unsub = useOrders.persist.onFinishHydration(() => setHydrated(true));
    return unsub;
  }, []);
  return hydrated;
}

/** Sync read for SSR fallback / server-side actions. */
export function readOrdersSync(): SavedOrder[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem("ohp-orders");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed?.state?.orders) ? parsed.state.orders : [];
  } catch {
    return [];
  }
}
