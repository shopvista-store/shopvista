import Link from "next/link";
import { redirect } from "next/navigation";
import { Search, Download, ShoppingBag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { EmptyState } from "@/components/ui/empty-state";
import { getMyOrders, getMyStoreServer } from "@/lib/seller-data";
import { formatCurrency, formatRelativeTime } from "@/lib/utils";

const statusStyles: Record<string, { label: string; variant: "brand" | "mint" | "butter" | "info" | "default" | "success" }> = {
  pending: { label: "New", variant: "butter" },
  confirmed: { label: "Confirmed", variant: "info" },
  preparing: { label: "Preparing", variant: "brand" },
  shipped: { label: "Shipped", variant: "mint" },
  delivered: { label: "Delivered", variant: "success" },
  cancelled: { label: "Cancelled", variant: "default" },
};

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const store = await getMyStoreServer();
  if (!store) redirect("/onboarding");
  const orders = await getMyOrders(store.id);
  const allTimeRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((s, o) => s + o.total, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
            Orders
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            {orders.length} order{orders.length === 1 ? "" : "s"} ·{" "}
            {formatCurrency(allTimeRevenue, store.currency)} all-time
          </p>
        </div>
        <Button variant="outline" size="md" leftIcon={<Download className="h-3.5 w-3.5" />}>
          Export CSV
        </Button>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag className="h-7 w-7" />}
          title="No orders yet"
          description="When customers check out, their orders will show up here."
          action={
            <Link href={`/${store.slug}`}>
              <Button variant="brand">View my store</Button>
            </Link>
          }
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
              {orders.map((o) => (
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
                      <p className="truncate text-[11px] text-ink-500">{o.customerPhone || "—"}</p>
                    </div>
                  </div>
                  <div className="col-span-12 sm:col-span-4">
                    <p className="text-xs text-ink-500">
                      {o.items.length} item{o.items.length === 1 ? "" : "s"}
                    </p>
                  </div>
                  <div className="hidden sm:col-span-1 sm:block">
                    <p className="text-xs text-ink-500">{formatRelativeTime(o.createdAt)}</p>
                  </div>
                  <div className="col-span-3 text-right sm:col-span-2">
                    <p className="text-sm font-bold text-ink-900">{formatCurrency(o.total, o.currency)}</p>
                  </div>
                  <div className="col-span-2 text-right sm:col-span-1">
                    <Badge variant={statusStyles[o.status]?.variant ?? "default"}>{statusStyles[o.status]?.label ?? o.status}</Badge>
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
