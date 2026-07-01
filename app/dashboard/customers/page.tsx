import { redirect } from "next/navigation";
import { Mail, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { getMyStoreServer, getMyOrders } from "@/lib/seller-data";
import { formatCurrency, formatRelativeTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function CustomersPage() {
  const store = await getMyStoreServer();
  if (!store) redirect("/onboarding");
  const orders = await getMyOrders(store.id);

  const map = new Map<string, { name: string; phone: string; orders: number; total: number; lastAt: string; currency: string }>();
  for (const o of orders) {
    if (o.status === "cancelled") continue;
    const key = o.customerPhone || o.customerName.toLowerCase();
    const existing = map.get(key);
    if (existing) {
      existing.orders += 1;
      existing.total += o.total;
      if (o.createdAt > existing.lastAt) existing.lastAt = o.createdAt;
    } else {
      map.set(key, {
        name: o.customerName,
        phone: o.customerPhone,
        orders: 1,
        total: o.total,
        lastAt: o.createdAt,
        currency: o.currency,
      });
    }
  }
  const customers = Array.from(map.values()).sort((a, b) => b.total - a.total);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
          Customers
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          {customers.length} unique buyer{customers.length === 1 ? "" : "s"}
        </p>
      </div>

      {customers.length === 0 ? (
        <EmptyState
          icon={<Users className="h-7 w-7" />}
          title="No customers yet"
          description="When people order, they'll show up here."
        />
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y divide-ink-100">
              {customers.map((c) => (
                <div key={c.phone || c.name} className="flex items-center gap-3 px-5 py-3.5">
                  <Avatar name={c.name} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-bold text-ink-900">{c.name}</p>
                      {c.orders >= 2 && <Badge variant="butter">VIP</Badge>}
                    </div>
                    <p className="text-xs text-ink-500">
                      {c.phone || "no phone"} · Last ordered {formatRelativeTime(c.lastAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-ink-900">{formatCurrency(c.total, c.currency)}</p>
                    <p className="text-xs text-ink-500">{c.orders} order{c.orders === 1 ? "" : "s"}</p>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Mail className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
