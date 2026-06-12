"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Download, ShoppingBag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { EmptyState } from "@/components/ui/empty-state";
import { demoOrders } from "@/lib/demo/data";
import { formatCurrency, formatRelativeTime } from "@/lib/utils";

const statusStyles: Record<string, { label: string; variant: "brand" | "mint" | "butter" | "info" | "default" | "success" }> = {
  pending: { label: "New", variant: "butter" },
  confirmed: { label: "Confirmed", variant: "info" },
  preparing: { label: "Preparing", variant: "brand" },
  shipped: { label: "Shipped", variant: "mint" },
  delivered: { label: "Delivered", variant: "success" },
  cancelled: { label: "Cancelled", variant: "default" },
};

const tabs = [
  { value: "all", label: "All" },
  { value: "pending", label: "New" },
  { value: "preparing", label: "In progress" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

export default function OrdersPage() {
  const [tab, setTab] = React.useState("all");
  const [query, setQuery] = React.useState("");

  const filtered = demoOrders.filter((o) => {
    const matchesTab =
      tab === "all"
        ? true
        : tab === "preparing"
          ? ["confirmed", "preparing"].includes(o.status)
          : o.status === tab;
    const matchesQuery =
      !query ||
      o.customerName.toLowerCase().includes(query.toLowerCase()) ||
      o.orderNumber.toLowerCase().includes(query.toLowerCase());
    return matchesTab && matchesQuery;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
            Orders
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            {demoOrders.length} orders · ${demoOrders.reduce((s, o) => s + o.total, 0).toFixed(2)} all-time
          </p>
        </div>
        <Button variant="outline" size="md" leftIcon={<Download className="h-3.5 w-3.5" />}>
          Export CSV
        </Button>
      </div>

      <Card>
        <CardContent className="space-y-4 p-4">
          <Input
            leftAdornment={<Search className="h-4 w-4" />}
            placeholder="Search by customer or order number..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="w-full overflow-x-auto no-scrollbar sm:w-fit">
              {tabs.map((t) => (
                <TabsTrigger key={t.value} value={t.value}>
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag className="h-7 w-7" />}
          title="No orders here yet"
          description="When orders come in, they'll show up here."
        />
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="sticky top-16 z-10 hidden grid-cols-12 gap-4 rounded-t-3xl border-b border-ink-100 bg-white/95 px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-ink-500 backdrop-blur sm:grid">
              <div className="col-span-1">#</div>
              <div className="col-span-3">Customer</div>
              <div className="col-span-4">Items</div>
              <div className="col-span-1">When</div>
              <div className="col-span-2 text-right">Total</div>
              <div className="col-span-1 text-right">Status</div>
            </div>
            <div className="divide-y divide-ink-100">
              {filtered.map((o) => (
                <Link
                  key={o.id}
                  href={`/dashboard/orders/${o.id}`}
                  className="grid grid-cols-12 items-center gap-4 px-6 py-3.5 transition hover:bg-ink-50"
                >
                  <div className="col-span-12 flex items-center gap-3 sm:col-span-1">
                    <span className="text-xs font-bold text-ink-500">{o.orderNumber}</span>
                  </div>
                  <div className="col-span-7 flex items-center gap-3 sm:col-span-3">
                    <Avatar name={o.customerName} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-ink-900">{o.customerName}</p>
                      <p className="truncate text-[11px] text-ink-500">{o.customerPhone}</p>
                    </div>
                  </div>
                  <div className="col-span-12 sm:col-span-4">
                    <div className="flex items-center gap-1">
                      {o.items.slice(0, 4).map((it, i) => (
                        <span key={i} className="grid h-7 w-7 place-items-center rounded-lg bg-ink-100 text-sm">
                          {it.emoji}
                        </span>
                      ))}
                      {o.items.length > 4 && (
                        <span className="text-xs font-semibold text-ink-500">+{o.items.length - 4}</span>
                      )}
                    </div>
                  </div>
                  <div className="hidden sm:col-span-1 sm:block">
                    <p className="text-xs text-ink-500">{formatRelativeTime(o.createdAt)}</p>
                  </div>
                  <div className="col-span-3 text-right sm:col-span-2">
                    <p className="text-sm font-bold text-ink-900">{formatCurrency(o.total)}</p>
                  </div>
                  <div className="col-span-2 text-right sm:col-span-1">
                    <Badge variant={statusStyles[o.status].variant}>{statusStyles[o.status].label}</Badge>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
