import "server-only";
import { createClient } from "@supabase/supabase-js";
import { mapStore } from "@/lib/data";
import type { DemoStore } from "@/lib/demo/data";

/**
 * Server-side reads for the platform admin.
 * Uses the service-role key so RLS is bypassed — admin sees every store.
 * NEVER expose this client to the browser.
 */

function adminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export interface AdminStoreRow {
  store: DemoStore;
  ownerId: string | null;
  ownerEmail: string | null;
  ownerName: string | null;
  productCount: number;
  orderCount: number;
  revenue: number;
  createdAt: string;
}

export async function listAllStores(): Promise<AdminStoreRow[]> {
  const c = adminClient();
  if (!c) return [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: stores } = await (c as any)
    .from("stores")
    .select("*, products(count), orders(total,status)")
    .order("created_at", { ascending: false });
  if (!stores) return [];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return stores.map((s: any) => {
    const orders = s.orders ?? [];
    return {
      store: mapStore(s),
      ownerId: s.owner_id,
      ownerEmail: null,
      ownerName: null,
      productCount: s.products?.[0]?.count ?? 0,
      orderCount: orders.length,
      revenue: orders
        .filter((o: { status: string }) => o.status !== "cancelled")
        .reduce((sum: number, o: { total: number }) => sum + Number(o.total ?? 0), 0),
      createdAt: s.created_at,
    };
  });
}

export interface PlatformStats {
  storeCount: number;
  publishedCount: number;
  orderCount: number;
  revenue: number;
  series: { day: string; revenue: number; orders: number }[];
}

export async function platformStats(): Promise<PlatformStats> {
  const c = adminClient();
  if (!c) {
    const days = Array.from({ length: 14 }).map((_, i) => {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - (13 - i));
      return { day: d.toISOString().slice(0, 10), revenue: 0, orders: 0 };
    });
    return { storeCount: 0, publishedCount: 0, orderCount: 0, revenue: 0, series: days };
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { count: storeCount } = await (c as any).from("stores").select("*", { count: "exact", head: true });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { count: publishedCount } = await (c as any)
    .from("stores")
    .select("*", { count: "exact", head: true })
    .eq("published", true);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: orders } = await (c as any)
    .from("orders")
    .select("total, status, created_at");

  const active = (orders ?? []).filter((o: { status: string }) => o.status !== "cancelled");
  const revenue = active.reduce((sum: number, o: { total: number }) => sum + Number(o.total ?? 0), 0);

  const days = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (13 - i));
    return { day: d.toISOString().slice(0, 10), ts: d.getTime(), revenue: 0, orders: 0 };
  });
  for (const o of active) {
    const od = new Date((o as { created_at: string }).created_at);
    od.setHours(0, 0, 0, 0);
    const idx = days.findIndex((d) => d.ts === od.getTime());
    if (idx >= 0) {
      days[idx].revenue += Number((o as { total: number }).total ?? 0);
      days[idx].orders += 1;
    }
  }

  return {
    storeCount: storeCount ?? 0,
    publishedCount: publishedCount ?? 0,
    orderCount: (orders ?? []).length,
    revenue,
    series: days.map(({ day, revenue, orders }) => ({ day, revenue, orders })),
  };
}
