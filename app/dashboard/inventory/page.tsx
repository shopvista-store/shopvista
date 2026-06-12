"use client";

import * as React from "react";
import Link from "next/link";
import {
  Search,
  Package,
  Boxes,
  AlertTriangle,
  XCircle,
  TrendingUp,
  ArrowUpDown,
  Plus,
  ChevronRight,
  Download,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dropdown, DropdownItem } from "@/components/ui/dropdown";
import { demoProducts } from "@/lib/demo/data";
import { cn, formatCurrency } from "@/lib/utils";

type FilterKey = "all" | "in" | "low" | "out";
type SortKey = "stock-asc" | "stock-desc" | "value-desc" | "name";

const LOW_THRESHOLD = 10;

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

export default function InventoryPage() {
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<FilterKey>("all");
  const [sort, setSort] = React.useState<SortKey>("stock-asc");

  const items = demoProducts.map((p) => ({
    ...p,
    status: stockStatus(p.stock),
    value: (p.stock ?? 0) * p.price,
  }));

  // Metrics
  const stats = {
    total: items.length,
    inStock: items.filter((i) => i.status === "in").length,
    lowStock: items.filter((i) => i.status === "low").length,
    outOfStock: items.filter((i) => i.status === "out").length,
    totalValue: items.reduce((s, i) => s + i.value, 0),
    totalUnits: items.reduce((s, i) => s + (i.stock ?? 0), 0),
  };

  const filtered = items
    .filter((i) => {
      if (query && !i.name.toLowerCase().includes(query.toLowerCase())) return false;
      if (filter !== "all" && i.status !== filter) return false;
      return true;
    })
    .sort((a, b) => {
      if (sort === "stock-asc") return (a.stock ?? Infinity) - (b.stock ?? Infinity);
      if (sort === "stock-desc") return (b.stock ?? -1) - (a.stock ?? -1);
      if (sort === "value-desc") return b.value - a.value;
      return a.name.localeCompare(b.name);
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
            Inventory
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            {stats.totalUnits} units across {stats.total} products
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

      {/* Metrics row */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        <MetricCard
          label="Total value"
          value={formatCurrency(stats.totalValue)}
          icon={<TrendingUp className="h-4 w-4" />}
          gradient="from-brand-400 to-brand-600"
        />
        <MetricCard
          label="In stock"
          value={stats.inStock}
          icon={<Boxes className="h-4 w-4" />}
          gradient="from-mint-400 to-mint-600"
        />
        <MetricCard
          label="Low stock"
          value={stats.lowStock}
          icon={<AlertTriangle className="h-4 w-4" />}
          gradient="from-amber-400 to-amber-600"
          highlight={stats.lowStock > 0}
        />
        <MetricCard
          label="Out of stock"
          value={stats.outOfStock}
          icon={<XCircle className="h-4 w-4" />}
          gradient="from-red-400 to-red-600"
          highlight={stats.outOfStock > 0}
        />
        <MetricCard
          label="Units total"
          value={stats.totalUnits}
          icon={<Package className="h-4 w-4" />}
          gradient="from-stone-400 to-stone-600"
        />
      </div>

      {/* Low-stock alert banner */}
      {stats.lowStock + stats.outOfStock > 0 && (
        <div className="flex items-start gap-3 rounded-3xl border border-amber-200 bg-amber-50 p-4 text-amber-900 sm:items-center">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-200">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-bold">
              {stats.outOfStock > 0 && `${stats.outOfStock} out of stock · `}
              {stats.lowStock > 0 && `${stats.lowStock} running low`}
            </p>
            <p className="mt-0.5 text-xs text-amber-800/80">
              Customers will hit "sold out" messages if you don't restock soon.
            </p>
          </div>
          <Button
            variant="brand"
            size="sm"
            onClick={() => setFilter(stats.outOfStock > 0 ? "out" : "low")}
          >
            Review
          </Button>
        </div>
      )}

      {/* Filters */}
      <Card>
        <CardContent className="space-y-4 p-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <Input
                leftAdornment={<Search className="h-4 w-4" />}
                placeholder="Search inventory..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Dropdown
              trigger={
                <Button variant="outline" size="md" leftIcon={<ArrowUpDown className="h-3.5 w-3.5" />}>
                  Sort: {sortLabel(sort)}
                </Button>
              }
            >
              <DropdownItem onClick={() => setSort("stock-asc")}>Stock — low to high</DropdownItem>
              <DropdownItem onClick={() => setSort("stock-desc")}>Stock — high to low</DropdownItem>
              <DropdownItem onClick={() => setSort("value-desc")}>Value — high to low</DropdownItem>
              <DropdownItem onClick={() => setSort("name")}>Name — A to Z</DropdownItem>
            </Dropdown>
          </div>

          <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterKey)}>
            <TabsList>
              <TabsTrigger value="all">All ({items.length})</TabsTrigger>
              <TabsTrigger value="in">In stock ({stats.inStock})</TabsTrigger>
              <TabsTrigger value="low">Low ({stats.lowStock})</TabsTrigger>
              <TabsTrigger value="out">Out ({stats.outOfStock})</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      {/* Inventory table */}
      <Card>
        <CardContent className="p-0">
          <div className="sticky top-16 z-10 hidden grid-cols-12 gap-4 rounded-t-3xl border-b border-ink-100 bg-white/95 px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-ink-500 backdrop-blur sm:grid">
            <div className="col-span-5">Product</div>
            <div className="col-span-2">Stock</div>
            <div className="col-span-2 text-right">Price</div>
            <div className="col-span-2 text-right">Value</div>
            <div className="col-span-1 text-right">Status</div>
          </div>
          <div className="divide-y divide-ink-100">
            {filtered.map((p) => (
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
                    <p className="truncate text-xs text-ink-500">SKU · {p.id.toUpperCase()}</p>
                  </div>
                </div>
                <div className="col-span-12 sm:col-span-2">
                  <StockBar stock={p.stock} />
                </div>
                <div className="hidden sm:col-span-2 sm:block sm:text-right">
                  <p className="text-sm font-bold text-ink-900">{formatCurrency(p.price)}</p>
                </div>
                <div className="hidden sm:col-span-2 sm:block sm:text-right">
                  <p className="text-sm font-bold text-ink-900">{formatCurrency(p.value)}</p>
                </div>
                <div className="col-span-3 flex items-center justify-end sm:col-span-1">
                  <Badge variant={statusMeta[p.status].variant}>{statusMeta[p.status].label}</Badge>
                  <ChevronRight className="ml-2 hidden h-4 w-4 text-ink-400 sm:block" />
                </div>
              </Link>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="px-6 py-16 text-center text-sm text-ink-500">
              No products match this view.
            </div>
          )}
        </CardContent>
      </Card>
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

function StockBar({ stock }: { stock: number | null }) {
  if (stock === null)
    return <span className="text-xs font-medium text-ink-400">Untracked</span>;
  const status = stockStatus(stock);
  const pct = Math.min(100, (stock / 30) * 100);
  const color =
    status === "in"
      ? "bg-mint-500"
      : status === "low"
        ? "bg-amber-500"
        : "bg-red-500";
  return (
    <div className="space-y-1">
      <div className="flex items-baseline justify-between gap-2">
        <span className={cn(
          "font-mono text-sm font-bold tabular-nums",
          status === "out" ? "text-red-600" : status === "low" ? "text-amber-700" : "text-ink-900"
        )}>
          {stock}
        </span>
        <span className="text-[10px] uppercase tracking-wider text-ink-400">
          {status === "out" ? "sold out" : status === "low" ? "low" : "healthy"}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
        <div className={cn("h-full rounded-full transition-all", color)} style={{ width: `${Math.max(2, pct)}%` }} />
      </div>
    </div>
  );
}

function sortLabel(s: SortKey) {
  switch (s) {
    case "stock-asc": return "Low stock first";
    case "stock-desc": return "High stock first";
    case "value-desc": return "Most valuable";
    case "name": return "Name";
  }
}
