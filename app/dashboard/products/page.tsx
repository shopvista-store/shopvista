"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, Search, Filter, MoreHorizontal, Package, ChevronDown, Eye, EyeOff, Copy, Trash2, Edit3, Grid2x2, List as ListIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dropdown, DropdownItem, DropdownSeparator } from "@/components/ui/dropdown";
import { EmptyState } from "@/components/ui/empty-state";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { toast } from "sonner";
import { demoCategories, demoProducts, type DemoProduct } from "@/lib/demo/data";
import { cn, formatCurrency } from "@/lib/utils";

type View = "grid" | "list";

export default function ProductsPage() {
  const [query, setQuery] = React.useState("");
  const [cat, setCat] = React.useState<string>("all");
  const [view, setView] = React.useState<View>("grid");
  const [deleteTarget, setDeleteTarget] = React.useState<DemoProduct | null>(null);

  const filtered = demoProducts.filter((p) => {
    const matchesQuery = !query || p.name.toLowerCase().includes(query.toLowerCase());
    const matchesCat = cat === "all" || p.categoryId === cat;
    return matchesQuery && matchesCat;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
            Products
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            {demoProducts.length} items · {demoProducts.filter((p) => p.active).length} live
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="md" leftIcon={<Filter className="h-3.5 w-3.5" />}>
            Filters
          </Button>
          <Link href="/dashboard/products/new">
            <Button variant="brand" size="md" leftIcon={<Plus className="h-3.5 w-3.5" />}>
              Add product
            </Button>
          </Link>
        </div>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <Input
                leftAdornment={<Search className="h-4 w-4" />}
                placeholder="Search products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setCat("all")}
                className={cn(
                  "shrink-0 rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition",
                  cat === "all"
                    ? "border-ink-900 bg-ink-900 text-white"
                    : "border-ink-200 text-ink-700 hover:border-ink-300"
                )}
              >
                All
              </button>
              {demoCategories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCat(c.id)}
                  className={cn(
                    "shrink-0 rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition",
                    cat === c.id
                      ? "border-ink-900 bg-ink-900 text-white"
                      : "border-ink-200 text-ink-700 hover:border-ink-300"
                  )}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <div className="flex rounded-2xl border-2 border-ink-200 p-1">
              <button
                onClick={() => setView("grid")}
                className={cn(
                  "grid h-8 w-9 place-items-center rounded-xl transition",
                  view === "grid" ? "bg-ink-900 text-white" : "text-ink-500"
                )}
              >
                <Grid2x2 className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setView("list")}
                className={cn(
                  "grid h-8 w-9 place-items-center rounded-xl transition",
                  view === "list" ? "bg-ink-900 text-white" : "text-ink-500"
                )}
              >
                <ListIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Package className="h-7 w-7" />}
          title="No products match"
          description="Try a different search or category."
          action={
            <Button variant="brand" onClick={() => { setQuery(""); setCat("all"); }}>
              Reset filters
            </Button>
          }
        />
      ) : view === "grid" ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <Link
              key={p.id}
              href={`/dashboard/products/${p.id}`}
              className="group block overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card transition-transform hover:-translate-y-1"
            >
              <div className={`relative grid aspect-square w-full place-items-center bg-gradient-to-br ${p.gradient} text-6xl`}>
                {p.emoji}
                {!p.active && (
                  <div className="absolute inset-0 grid place-items-center bg-ink-900/40">
                    <Badge variant="default" className="bg-white">Hidden</Badge>
                  </div>
                )}
                {p.compareAtPrice && (
                  <Badge variant="brand" className="absolute left-2 top-2 shadow-soft">
                    Sale
                  </Badge>
                )}
                {/* Always visible on touch; fades in on hover for desktop. */}
                <div className="absolute right-2 top-2 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                  <Dropdown
                    trigger={
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-soft backdrop-blur">
                        <MoreHorizontal className="h-4 w-4 text-ink-700" />
                      </span>
                    }
                  >
                    <DropdownItem icon={<Edit3 className="h-3.5 w-3.5" />}>Edit</DropdownItem>
                    <DropdownItem icon={<Copy className="h-3.5 w-3.5" />}>Duplicate</DropdownItem>
                    <DropdownItem icon={p.active ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}>
                      {p.active ? "Unpublish" : "Publish"}
                    </DropdownItem>
                    <DropdownSeparator />
                    <DropdownItem
                      destructive
                      icon={<Trash2 className="h-3.5 w-3.5" />}
                      onClick={() => setDeleteTarget(p)}
                    >
                      Delete
                    </DropdownItem>
                  </Dropdown>
                </div>
              </div>
              <div className="p-3.5">
                <p className="line-clamp-1 text-[15px] font-bold text-ink-900">{p.name}</p>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-base font-extrabold text-ink-900">
                    {formatCurrency(p.price)}
                  </span>
                  {p.compareAtPrice && (
                    <span className="text-xs text-ink-400 line-through">
                      {formatCurrency(p.compareAtPrice)}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-ink-500">
                  {p.stock !== null ? `${p.stock} in stock` : "∞ stock"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y divide-ink-100">
              {filtered.map((p) => (
                <Link
                  key={p.id}
                  href={`/dashboard/products/${p.id}`}
                  className="flex items-center gap-4 px-5 py-3 transition hover:bg-ink-50"
                >
                  <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${p.gradient} text-2xl`}>
                    {p.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-ink-900">{p.name}</p>
                    <p className="truncate text-xs text-ink-500">{p.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-ink-900">{formatCurrency(p.price)}</p>
                    <p className="text-xs text-ink-500">{p.stock} in stock</p>
                  </div>
                  {p.active ? (
                    <Badge variant="mint">Live</Badge>
                  ) : (
                    <Badge variant="default">Hidden</Badge>
                  )}
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          toast.success(`"${deleteTarget?.name}" deleted`);
          setDeleteTarget(null);
        }}
        title={`Delete "${deleteTarget?.name}"?`}
        description="This removes the product from your store for good. This can't be undone."
        confirmLabel="Delete product"
      />
    </div>
  );
}
