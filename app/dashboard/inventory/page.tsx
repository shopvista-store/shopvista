import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Package,
  Boxes,
  AlertTriangle,
  XCircle,
  TrendingUp,
  Plus,
  ChevronRight,
  Download,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { getMyStoreServer, getMyProducts } from "@/lib/seller-data";
import { cn, formatCurrency } from "@/lib/utils";

const LOW_THRESHOLD = 10;

export const dynamic = "force-dynamic";

function stockStatus(stock: number | null) {
  if (stock === null) return "untracked" as const;
  if (stock === 0) return "out" as const;
  if (stock <= LOW_THRESHOLD) return "low" as const;
  return "in" as const;
}

const statusMeta: Record<string, { label: string; variant: "default" | "success" | "warning" | "danger" }> = {
  in: { label: "In stock", variant: "success" },
  low: { label: "Low stock", variant: "warning" },
  out: { label: "Out", variant: "danger" },
  untracked: { label: "Untracked", variant: "default" },
};

export default async function InventoryPage() {
  const store = await getMyStoreServer();
  if (!store) redirect("/onboarding");
  const products = await getMyProducts(store.id);
  const currency = store.currency;

  const items = products.map((p) => ({
    ...p,
    status: stockStatus(p.stock),
    value: (p.stock ?? 0) * p.price,
  }));
  const stats = {
    total: items.length,
    inStock: items.filter((i) => i.status === "in").length,
    lowStock: items.filter((i) => i.status === "low").length,
    outOfStock: items.filter((i) => i.status === "out").length,
    totalValue: items.reduce((s, i) => s + i.value, 0),
    totalUnits: items.reduce((s, i) => s + (i.stock ?? 0), 0),
  };
  const sorted = items.sort((a, b) => (a.stock ?? Infinity) - (b.stock ?? Infinity));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
            Inventory
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            {stats.totalUnits} unit{stats.totalUnits === 1 ? "" : "s"} across {stats.total} product
            {stats.total === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="md" leftIcon={<Download className="h-3.5 w-3.5" />}>
            Export
          </Button>
          <Link href="/dashboard/products/new">
            <Button variant="brand" size="md" leftIcon={<Plus className="h-3.5 w-3.5" />}>
              Add product
            </Button>
          </Link>
        </div>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<Package className="h-7 w-7" />}
          title="No products yet"
          description="Add your first product to start tracking inventory."
          action={
            <Link href="/dashboard/products/new">
              <Button variant="brand" leftIcon={<Plus className="h-3.5 w-3.5" />}>
                Add product
              </Button>
            </Link>
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            <MetricCard label="Total value" value={formatCurrency(stats.totalValue, currency)} icon={<TrendingUp className="h-4 w-4" />} gradient="from-brand-400 to-brand-600" />
            <MetricCard label="In stock" value={stats.inStock} icon={<Boxes className="h-4 w-4" />} gradient="from-mint-400 to-mint-600" />
            <MetricCard label="Low stock" value={stats.lowStock} icon={<AlertTriangle className="h-4 w-4" />} gradient="from-amber-400 to-amber-600" highlight={stats.lowStock > 0} />
            <MetricCard label="Out of stock" value={stats.outOfStock} icon={<XCircle className="h-4 w-4" />} gradient="from-red-400 to-red-600" highlight={stats.outOfStock > 0} />
            <MetricCard label="Units total" value={stats.totalUnits} icon={<Package className="h-4 w-4" />} gradient="from-stone-400 to-stone-600" />
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="divide-y divide-ink-100">
                {sorted.map((p) => (
                  <Link
                    key={p.id}
                    href={`/dashboard/products/${p.id}`}
                    className="grid grid-cols-12 items-center gap-4 px-4 py-3 transition hover:bg-ink-50 sm:px-6"
                  >
                    <div className="col-span-9 flex items-center gap-3 sm:col-span-5">
                      <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${p.gradient} text-2xl shadow-soft`}>
                        {p.emoji}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-ink-900">{p.name}</p>
                        <p className="truncate text-xs text-ink-500">{p.stock === null ? "Untracked" : `${p.stock} in stock`}</p>
                      </div>
                    </div>
                    <div className="hidden sm:col-span-2 sm:block sm:text-right">
                      <p className="text-sm font-bold text-ink-900">{formatCurrency(p.price, currency)}</p>
                    </div>
                    <div className="hidden sm:col-span-2 sm:block sm:text-right">
                      <p className="text-sm font-bold text-ink-900">{formatCurrency(p.value, currency)}</p>
                    </div>
                    <div className="col-span-3 flex items-center justify-end sm:col-span-3">
                      <Badge variant={statusMeta[p.status].variant}>{statusMeta[p.status].label}</Badge>
                      <ChevronRight className="ml-2 hidden h-4 w-4 text-ink-400 sm:block" />
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

function MetricCard({
  label,
  value,
  icon,
  gradient,
  highlight,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  gradient: string;
  highlight?: boolean;
}) {
  return (
    <Card className={cn("relative overflow-hidden", highlight && "ring-2 ring-amber-400/50")}>
      <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${gradient} opacity-15 blur-2xl`} />
      <CardContent className="relative space-y-1.5 p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-500">{label}</span>
          <span className={`grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br ${gradient} text-white`}>
            {icon}
          </span>
        </div>
        <div className="font-display text-2xl font-black text-ink-900 sm:text-3xl">{value}</div>
      </CardContent>
    </Card>
  );
}
