"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag, Tag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { useCart, useCartHydrated } from "@/lib/cart-store";
import { formatCurrency } from "@/lib/utils";
import type { DemoStore } from "@/lib/demo/data";

export function CartView({ store }: { store: DemoStore }) {
  const hydrated = useCartHydrated();
  // Subscribe to the raw array (stable reference) — derive per-store list in render.
  // Avoids React 19's "getSnapshot should be cached" loop from fresh filter() arrays.
  const allItems = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const items = React.useMemo(
    () => allItems.filter((i) => i.storeSlug === store.slug),
    [allItems, store.slug]
  );
  const subtotal = React.useMemo(
    () => items.reduce((s, i) => s + i.price * i.quantity, 0),
    [items]
  );
  const [promo, setPromo] = React.useState("");
  const shipping = subtotal > 25 ? 0 : 4;
  const total = subtotal + shipping;

  // Render a stable shell on SSR + first client paint. Real cart shows once
  // zustand-persist rehydrates localStorage. Prevents hydration mismatch.
  if (!hydrated) {
    return (
      <div className="container-page mt-10">
        <div className="h-64 animate-pulse rounded-3xl bg-ink-50" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-page mt-10">
        <EmptyState
          icon={<ShoppingBag className="h-7 w-7" />}
          title="Your cart's empty"
          description="Add a few things from the store and they'll show up here."
          action={
            <Link href={`/${store.slug}`}>
              <Button variant="brand">Browse {store.name}</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container-page mt-6">
      <Link
        href={`/${store.slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Continue shopping
      </Link>

      <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-ink-900 sm:text-4xl">
        Your cart
      </h1>
      <p className="mt-1 text-sm text-ink-500">
        {items.reduce((s, i) => s + i.quantity, 0)} item
        {items.reduce((s, i) => s + i.quantity, 0) === 1 ? "" : "s"}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex items-center gap-3 p-3">
                <div className={`grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${item.gradient} text-4xl`}>
                  {item.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-bold text-ink-900 sm:text-base">{item.name}</p>
                  <p className="mt-0.5 text-sm font-extrabold text-brand-600">
                    {formatCurrency(item.price, store.currency)}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="inline-flex items-stretch overflow-hidden rounded-xl border-2 border-ink-200">
                      <button
                        onClick={() => setQty(item.id, item.quantity - 1)}
                        className="grid h-8 w-8 place-items-center hover:bg-ink-100"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <div className="grid h-8 w-9 place-items-center text-xs font-extrabold">{item.quantity}</div>
                      <button
                        onClick={() => setQty(item.id, item.quantity + 1)}
                        className="grid h-8 w-8 place-items-center hover:bg-ink-100"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => remove(item.id)}
                      className="grid h-8 w-8 place-items-center rounded-xl text-ink-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-ink-900">
                    {formatCurrency(item.price * item.quantity, store.currency)}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          <Card className="lg:sticky lg:top-6">
            <CardContent className="space-y-4 p-5">
              <div className="flex gap-2">
                <Input
                  leftAdornment={<Tag className="h-4 w-4" />}
                  placeholder="Promo code"
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                />
                <Button variant="outline">Apply</Button>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-ink-600">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal, store.currency)}</span>
                </div>
                <div className="flex justify-between text-ink-600">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0
                      ? "Free 🎉"
                      : formatCurrency(shipping, store.currency)}
                  </span>
                </div>
                {shipping > 0 && (
                  <div className="rounded-xl bg-mint-50 p-2.5 text-[11px] font-semibold text-mint-700">
                    Add {formatCurrency(25 - subtotal, store.currency)} more for free shipping
                  </div>
                )}
              </div>

              <div className="flex items-baseline justify-between border-t border-ink-100 pt-3">
                <span className="text-sm font-bold text-ink-700">Total</span>
                <span className="font-display text-2xl font-black text-ink-900">
                  {formatCurrency(total, store.currency)}
                </span>
              </div>

              <Link href={`/${store.slug}/checkout`} className="block">
                <Button variant="brand" size="lg" className="w-full">
                  Check out → {formatCurrency(total, store.currency)}
                </Button>
              </Link>
              <p className="text-center text-[11px] text-ink-500">
                🔒 Secure checkout · Multiple payment options
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
