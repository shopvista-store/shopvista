import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { mapStore, mapProduct } from "@/lib/data";
import type { DemoStore, DemoProduct, DemoCategory, DemoOrder } from "@/lib/demo/data";

/**
 * Server-side reads scoped to the logged-in seller. RLS enforces ownership.
 * `cache()` dedupes calls within a single server request so navigating between
 * dashboard pages doesn't refire the same Supabase query multiple times.
 */

export const getCurrentUserId = cache(async (): Promise<string | null> => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user?.id ?? null;
});

export const getMyStoreServer = cache(async (): Promise<DemoStore | null> => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from("stores")
    .select("*")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error || !data) return null;
  return mapStore(data);
});

export async function getMyProducts(storeId: string): Promise<DemoProduct[]> {
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from("products")
    .select("*")
    .eq("store_id", storeId)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map(mapProduct);
}

export async function getMyCategories(storeId: string): Promise<DemoCategory[]> {
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from("categories")
    .select("*")
    .eq("store_id", storeId)
    .order("position", { ascending: true });
  if (error || !data) return [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return data.map((c: any) => ({ id: c.id, storeId: c.store_id, name: c.name, slug: c.slug }));
}

export interface SellerOrder {
  id: string;
  storeId: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string | null;
  shippingAddress: {
    address?: string;
    city?: string;
    zip?: string;
    notes?: string;
  } | null;
  subtotal: number;
  shippingFee: number;
  total: number;
  currency: string;
  status: DemoOrder["status"];
  notes: string | null;
  createdAt: string;
  items: { id: string; name: string; price: number; quantity: number; emoji?: string }[];
}

export async function getMyOrders(storeId: string): Promise<SellerOrder[]> {
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from("orders")
    .select("*, order_items(*)")
    .eq("store_id", storeId)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return data.map((o: any) => ({
    id: o.id,
    storeId: o.store_id,
    orderNumber: o.order_number,
    customerName: o.customer_name,
    customerPhone: o.customer_phone,
    customerEmail: o.customer_email,
    shippingAddress: o.shipping_address,
    subtotal: Number(o.subtotal),
    shippingFee: Number(o.shipping_fee),
    total: Number(o.total),
    currency: o.currency,
    status: o.status,
    notes: o.notes,
    createdAt: o.created_at,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    items: (o.order_items ?? []).map((it: any) => ({
      id: it.id,
      name: it.name,
      price: Number(it.price),
      quantity: it.quantity,
      emoji: undefined,
    })),
  }));
}

export async function getMyOrder(orderId: string): Promise<SellerOrder | null> {
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from("orders")
    .select("*, order_items(*)")
    .eq("id", orderId)
    .maybeSingle();
  if (error || !data) return null;
  return {
    id: data.id,
    storeId: data.store_id,
    orderNumber: data.order_number,
    customerName: data.customer_name,
    customerPhone: data.customer_phone,
    customerEmail: data.customer_email,
    shippingAddress: data.shipping_address,
    subtotal: Number(data.subtotal),
    shippingFee: Number(data.shipping_fee),
    total: Number(data.total),
    currency: data.currency,
    status: data.status,
    notes: data.notes,
    createdAt: data.created_at,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    items: (data.order_items ?? []).map((it: any) => ({
      id: it.id,
      name: it.name,
      price: Number(it.price),
      quantity: it.quantity,
      emoji: undefined,
    })),
  };
}
