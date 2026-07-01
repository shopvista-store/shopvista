"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useCart } from "@/lib/cart-store";
import { cn, formatCurrency } from "@/lib/utils";
import type { DemoStore, DemoCategory, DemoProduct } from "@/lib/demo/data";
import type { StorefrontLayout } from "@/lib/storefront-theme";

interface Props {
  store: DemoStore;
  categories: DemoCategory[];
  products: DemoProduct[];
  layout?: StorefrontLayout;
  productsPerRow?: 2 | 3 | 4;
  showSearch?: boolean;
  showStock?: boolean;
  showSaleBadges?: boolean;
}

export function StorefrontGrid({
  store,
  categories,
  products,
  layout = "grid",
  productsPerRow = 3,
  showSearch = true,
  showStock = true,
  showSaleBadges = true,
}: Props) {
  const [cat, setCat] = React.useState<string>("all");
  const [query, setQuery] = React.useState("");
  const add = useCart((s) => s.add);

  const filtered = products.filter((p) => {
    const matchesCat = cat === "all" || p.categoryId === cat;
    const matchesQ = !query || p.name.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQ;
  });

  const gridCols =
    productsPerRow === 2
      ? "grid-cols-2 md:grid-cols-2"
      : productsPerRow === 4
        ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        : "grid-cols-2 md:grid-cols-2 lg:grid-cols-3";
  return (
    <div className="space-y-6" id="products">
      <div className="flex flex-col gap-3">
        {showSearch && (
          <Input
            leftAdornment={<Search className="h-4 w-4" />}
            placeholder="Search this store..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        )}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          <CategoryChip active={cat === "all"} onClick={() => setCat("all")}>
            All
          </CategoryChip>
          {categories.map((c) => (
            <CategoryChip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>
              {c.name}
            </CategoryChip>
          ))}
        </div>
      </div>

      {layout === "list" ? (
        <div className="space-y-2">
          {filtered.map((p) => (
            <Link
              key={p.id}
              href={`/${store.slug}/p/${p.id}`}
              className="group flex items-center gap-3 rounded-2xl bg-white p-3 shadow-soft ring-1 ring-ink-100 transition hover:ring-ink-200"
            >
              <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${p.gradient} text-3xl`}>
                {p.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 text-sm font-bold text-ink-900">{p.name}</p>
                {p.description && (
                  <p className="line-clamp-1 text-xs text-ink-500">{p.description}</p>
                )}
                <p className="mt-0.5 text-sm font-extrabold text-ink-900">
                  {formatCurrency(p.price, store.currency)}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  add({
                    id: p.id,
                    storeSlug: store.slug,
                    name: p.name,
                    price: p.price,
                    emoji: p.emoji,
                    gradient: p.gradient,
                  });
                }}
                aria-label={`Add ${p.name}`}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink-900 text-white"
              >
                <Plus className="h-4 w-4" />
              </button>
            </Link>
          ))}
          {filtered.length === 0 && (
            <div className="rounded-3xl border-2 border-dashed border-ink-200 bg-ink-50/60 py-14 text-center text-sm text-ink-500">
              {products.length === 0 ? "No products yet." : "No matches."}
            </div>
          )}
        </div>
      ) : (
      <>
      <div className={`grid gap-4 sm:gap-5 ${gridCols}`}>
        {filtered.map((p) => (
          <div key={p.id}>
            <Link
              href={`/${store.slug}/p/${p.id}`}
              className="group relative block overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-ink-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card hover:ring-ink-200"
            >
              <div className={`relative grid aspect-square w-full place-items-center overflow-hidden bg-gradient-to-br ${p.gradient}`}>
                <span className="relative z-10 text-7xl drop-shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  {p.emoji}
                </span>
                {/* Subtle radial highlight */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.4),transparent_50%)]" />

                {showSaleBadges && p.compareAtPrice && (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-700 shadow-soft backdrop-blur">
                    Save {Math.round(((p.compareAtPrice - p.price) / p.compareAtPrice) * 100)}%
                  </span>
                )}

                {showStock && p.stock !== null && p.stock <= 5 && p.stock > 0 && (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-butter-500 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-soft">
                    🔥 {p.stock} left
                  </span>
                )}

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    add({
                      id: p.id,
                      storeSlug: store.slug,
                      name: p.name,
                      price: p.price,
                      emoji: p.emoji,
                      gradient: p.gradient,
                    });
                  }}
                  aria-label={`Add ${p.name} to cart`}
                  className="absolute bottom-3 right-3 grid h-11 w-11 translate-y-1 place-items-center rounded-full bg-ink-900 text-white opacity-90 shadow-pop transition-all duration-300 group-hover:translate-y-0 group-hover:scale-110 group-hover:opacity-100 active:scale-95"
                >
                  <Plus className="h-5 w-5" strokeWidth={2.5} />
                </button>
              </div>
              <div className="p-4">
                <p className="line-clamp-1 text-[15px] font-bold text-ink-900">{p.name}</p>
                <div className="mt-1.5 flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-base font-extrabold text-ink-900">
                      {formatCurrency(p.price, store.currency)}
                    </span>
                    {showSaleBadges && p.compareAtPrice && (
                      <span className="text-xs text-ink-400 line-through">
                        {formatCurrency(p.compareAtPrice, store.currency)}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-ink-400 group-hover:text-brand-600">
                    View →
                  </span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-3xl border-2 border-dashed border-ink-200 bg-ink-50/60 py-14 text-center">
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-white text-2xl shadow-soft">
            🛍️
          </div>
          {products.length === 0 ? (
            <>
              <p className="text-sm font-bold text-ink-900">No products yet</p>
              <p className="mt-1 text-sm text-ink-500">This store is just getting started — check back soon.</p>
            </>
          ) : (
            <p className="text-sm text-ink-500">No products match &ldquo;{query}&rdquo;. Try something else.</p>
          )}
        </div>
      )}
      </>
      )}
    </div>
  );
}


function CategoryChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "shrink-0 rounded-full border-2 px-4 py-2 text-sm font-bold transition-all active:scale-95",
        active
          ? "border-brand-500 bg-brand-500 text-white shadow-pop"
          : "border-ink-200 bg-white text-ink-600 hover:border-brand-300 hover:text-brand-700"
      )}
    >
      {children}
    </button>
  );
}
