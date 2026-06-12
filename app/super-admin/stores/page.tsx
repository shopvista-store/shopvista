"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Store } from "lucide-react";
import { demoStores, demoProducts, demoOrders } from "@/lib/demo/data";
import { getMyStore, type MyStore } from "@/lib/my-store";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

/**
 * Super-admin overview: every store on the platform at a glance.
 * Demo mode lists demo stores + any trial store created on this device.
 * With Supabase connected, this becomes a `select * from stores` view.
 */
export default function AdminStoresPage() {
  const [mine, setMine] = React.useState<MyStore | null>(null);
  React.useEffect(() => setMine(getMyStore()), []);

  const rows = [
    ...demoStores.map((s) => ({
      id: s.id,
      name: s.name,
      slug: s.slug,
      emoji: s.emoji,
      published: s.published,
      products: demoProducts.filter((p) => p.storeId === s.id).length,
      orders: demoOrders.filter((o) => o.storeId === s.id).length,
      revenue: demoOrders
        .filter((o) => o.storeId === s.id && o.status !== "cancelled")
        .reduce((sum, o) => sum + o.total, 0),
      href: `/${s.slug}`,
    })),
    ...(mine
      ? [
          {
            id: mine.store.id,
            name: mine.store.name,
            slug: mine.store.slug,
            emoji: mine.store.emoji,
            published: mine.store.published,
            products: mine.products.length,
            orders: 0,
            revenue: 0,
            href: "/store-preview",
          },
        ]
      : []),
  ];

  return (
    <main className="min-h-screen bg-ink-50 px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/super-admin"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Super admin
        </Link>
        <div className="mt-2 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-900 text-white">
            <Store className="h-5 w-5" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-black text-ink-900">All stores</h1>
            <p className="text-sm text-ink-500">{rows.length} on the platform</p>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card">
          <div className="hidden grid-cols-12 gap-3 border-b border-ink-100 px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-ink-500 sm:grid">
            <div className="col-span-5">Store</div>
            <div className="col-span-2 text-right">Products</div>
            <div className="col-span-2 text-right">Orders</div>
            <div className="col-span-2 text-right">Revenue</div>
            <div className="col-span-1" />
          </div>
          <div className="divide-y divide-ink-100">
            {rows.map((s) => (
              <Link
                key={s.id}
                href={s.href}
                className="grid grid-cols-12 items-center gap-3 px-5 py-3.5 transition hover:bg-ink-50"
              >
                <div className="col-span-9 flex items-center gap-3 sm:col-span-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink-100 text-xl">
                    {s.emoji}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-ink-900">{s.name}</p>
                    <p className="truncate font-mono text-xs text-ink-500">ohp.co/{s.slug}</p>
                  </div>
                  <Badge variant={s.published ? "mint" : "default"}>
                    {s.published ? "Live" : "Hidden"}
                  </Badge>
                </div>
                <div className="hidden text-right text-sm font-semibold tabular-nums text-ink-700 sm:col-span-2 sm:block">
                  {s.products}
                </div>
                <div className="hidden text-right text-sm font-semibold tabular-nums text-ink-700 sm:col-span-2 sm:block">
                  {s.orders}
                </div>
                <div className="col-span-2 text-right text-sm font-bold tabular-nums text-ink-900">
                  {formatCurrency(s.revenue)}
                </div>
                <div className="col-span-1 flex justify-end">
                  <ExternalLink className="h-4 w-4 text-ink-400" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-ink-400">
          Demo data · connects to all real stores once Supabase is live
        </p>
      </div>
    </main>
  );
}
