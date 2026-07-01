import { redirect } from "next/navigation";
import { TrendingUp, ShoppingBag, Users, DollarSign, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { PlanGate } from "@/components/plan-gate";
import { getMyStoreServer, getMyOrders } from "@/lib/seller-data";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  const store = await getMyStoreServer();
  if (!store) redirect("/onboarding");
  const orders = await getMyOrders(store.id);

  const active = orders.filter((o) => o.status !== "cancelled");
  const revenue = active.reduce((s, o) => s + o.total, 0);
  const ordersCount = active.length;
  const customers = new Set(active.map((o) => o.customerPhone || o.customerName.toLowerCase())).size;
  const avgOrder = ordersCount > 0 ? revenue / ordersCount : 0;

  const days = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (13 - i));
    return { day: d.toISOString().slice(0, 10), ts: d.getTime(), revenue: 0, orders: 0 };
  });
  for (const o of active) {
    const od = new Date(o.createdAt);
    od.setHours(0, 0, 0, 0);
    const idx = days.findIndex((d) => d.ts === od.getTime());
    if (idx >= 0) {
      days[idx].revenue += o.total;
      days[idx].orders += 1;
    }
  }
  const series = days.map(({ day, revenue, orders }) => ({ day, revenue, orders }));

  const productMap = new Map<string, { name: string; sold: number; revenue: number }>();
  for (const o of active) {
    for (const it of o.items) {
      const cur = productMap.get(it.name);
      if (cur) {
        cur.sold += it.quantity;
        cur.revenue += it.price * it.quantity;
      } else {
        productMap.set(it.name, { name: it.name, sold: it.quantity, revenue: it.price * it.quantity });
      }
    }
  }
  const topProducts = Array.from(productMap.values()).sort((a, b) => b.sold - a.sold).slice(0, 6);
  const topMaxSold = topProducts[0]?.sold || 1;
  const currency = store.currency;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
          Analytics
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          What's working, what's not, and where to focus.
        </p>
      </div>

      <PlanGate
        feature="advancedAnalytics"
        title="Deep analytics is a Studio feature"
        description="See cohorts, top products, traffic sources, and revenue trends. Free plan shows the last 7 days only."
      >
        {orders.length === 0 ? (
          <EmptyState
            icon={<BarChart3 className="h-7 w-7" />}
            title="No data yet"
            description="When your store starts taking orders, analytics will fill in here."
          />
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {[
                { label: "Revenue", value: formatCurrency(revenue, currency), icon: DollarSign },
                { label: "Orders", value: ordersCount, icon: ShoppingBag },
                { label: "Customers", value: customers, icon: Users },
                { label: "Avg. order", value: formatCurrency(avgOrder, currency), icon: TrendingUp },
              ].map((s) => (
                <Card key={s.label}>
                  <CardContent className="space-y-1 p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-ink-500">
                        {s.label}
                      </span>
                      <s.icon className="h-4 w-4 text-ink-400" />
                    </div>
                    <div className="font-display text-2xl font-black sm:text-3xl">{s.value}</div>
                    <Badge variant="mint">Live</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Revenue — last 14 days</CardTitle>
              </CardHeader>
              <CardContent>
                <RevenueChart data={series} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top products</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {topProducts.length === 0 ? (
                  <p className="text-sm text-ink-500">No product sales yet.</p>
                ) : (
                  topProducts.map((p) => (
                    <div key={p.name} className="flex items-center gap-3 rounded-2xl border border-ink-100 p-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-100 text-xl">
                        📦
                      </span>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-ink-900">{p.name}</p>
                        <div className="mt-1 h-1.5 w-full rounded-full bg-ink-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600"
                            style={{ width: `${(p.sold / topMaxSold) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-ink-900">{p.sold}</p>
                        <p className="text-[10px] text-ink-500">{formatCurrency(p.revenue, currency)}</p>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </>
        )}
      </PlanGate>
    </div>
  );
}
