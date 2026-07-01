import Link from "next/link";
import { Store, ShoppingBag, DollarSign, TrendingUp, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { listAllStores, platformStats } from "@/lib/admin-data";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminOverview() {
  const [stats, stores] = await Promise.all([platformStats(), listAllStores()]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
            Platform overview
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Everything happening across every store you host.
          </p>
        </div>
        <Link href="/admin/stores">
          <Button variant="brand">Manage stores</Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Metric label="Stores" value={stats.storeCount} icon={<Store className="h-4 w-4" />} delta={`${stats.publishedCount} published`} />
        <Metric label="Live" value={stats.publishedCount} icon={<TrendingUp className="h-4 w-4" />} delta="Visible to buyers" />
        <Metric label="Orders" value={stats.orderCount} icon={<ShoppingBag className="h-4 w-4" />} delta="All-time" />
        <Metric label="GMV" value={formatCurrency(stats.revenue)} icon={<DollarSign className="h-4 w-4" />} delta="All-time" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardContent className="p-5 sm:p-6">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink-500">
                  Platform GMV — last 14 days
                </p>
                <p className="font-display text-2xl font-black">
                  {formatCurrency(stats.series.reduce((s, d) => s + d.revenue, 0))}
                </p>
              </div>
              <Badge variant="mint">Live</Badge>
            </div>
            <RevenueChart data={stats.series} />
          </CardContent>
        </Card>
        <Card>
          <div className="border-b border-ink-100 px-5 py-3.5">
            <h3 className="text-sm font-bold text-ink-900">At a glance</h3>
          </div>
          <CardContent className="space-y-3 pt-4">
            <Row icon={<Store className="h-4 w-4" />} label="Total stores" value={String(stats.storeCount)} />
            <Row icon={<Eye className="h-4 w-4" />} label="Published" value={String(stats.publishedCount)} />
            <Row icon={<ShoppingBag className="h-4 w-4" />} label="Orders" value={String(stats.orderCount)} />
            <Row icon={<DollarSign className="h-4 w-4" />} label="Revenue" value={formatCurrency(stats.revenue)} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between border-b border-ink-100 px-5 py-3.5">
          <h3 className="text-sm font-bold text-ink-900">Top stores</h3>
          <Link href="/admin/stores">
            <Button variant="ghost" size="sm">View all</Button>
          </Link>
        </div>
        <CardContent className="px-0 pb-0">
          {stores.length === 0 ? (
            <EmptyState
              icon={<Store className="h-7 w-7" />}
              title="No stores yet"
              description="When a seller creates a store, it'll appear here."
            />
          ) : (
            <div className="divide-y divide-ink-100">
              {stores.slice(0, 5).map((row) => (
                <div key={row.store.id} className="grid grid-cols-12 items-center gap-3 px-5 py-3.5">
                  <div className="col-span-7 flex items-center gap-3 sm:col-span-5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-100 text-lg">
                      {row.store.emoji}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-ink-900">{row.store.name}</p>
                      <p className="truncate font-mono text-xs text-ink-500">ohp.co/{row.store.slug}</p>
                    </div>
                  </div>
                  <div className="hidden sm:col-span-2 sm:block">
                    <p className="text-xs text-ink-500">{row.productCount} product{row.productCount === 1 ? "" : "s"}</p>
                  </div>
                  <div className="col-span-2 text-right">
                    <p className="text-sm font-bold text-ink-900 tabular-nums">{row.orderCount}</p>
                    <p className="text-[10px] text-ink-400">orders</p>
                  </div>
                  <div className="col-span-3 text-right">
                    <p className="text-sm font-bold text-ink-900 tabular-nums">{formatCurrency(row.revenue)}</p>
                    <p className="text-[10px] text-ink-400">revenue</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Metric({ label, value, icon, delta }: { label: string; value: string | number; icon: React.ReactNode; delta: string; }) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-500">{label}</span>
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-ink-100 text-ink-700">{icon}</span>
        </div>
        <p className="font-display text-3xl font-black text-ink-900">{value}</p>
        <p className="mt-1 text-xs font-semibold text-mint-700">{delta}</p>
      </CardContent>
    </Card>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink-100 text-ink-700">{icon}</span>
      <div className="flex-1">
        <p className="text-xs font-semibold text-ink-500">{label}</p>
        <p className="text-base font-extrabold text-ink-900">{value}</p>
      </div>
    </div>
  );
}
