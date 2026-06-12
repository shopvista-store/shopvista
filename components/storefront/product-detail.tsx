"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Minus, Plus, ShoppingBag, Truck, Shield, Heart, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/lib/cart-store";
import { formatCurrency, cn } from "@/lib/utils";
import type { DemoStore, DemoProduct } from "@/lib/demo/data";

interface Props {
  store: DemoStore;
  product: DemoProduct;
  related: DemoProduct[];
}

export function ProductDetail({ store, product, related }: Props) {
  const [qty, setQty] = React.useState(1);
  const add = useCart((s) => s.add);

  function handleAdd() {
    add(
      {
        id: product.id,
        storeSlug: store.slug,
        name: product.name,
        price: product.price,
        emoji: product.emoji,
        gradient: product.gradient,
      },
      qty
    );
    toast.success(`${qty} × ${product.name} added`, {
      description: "Tap the cart to check out",
    });
  }

  return (
    <div className="container-page mt-6">
      <Link
        href={`/${store.slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to {store.name}
      </Link>

      <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className={`relative grid aspect-square w-full place-items-center overflow-hidden rounded-[2.5rem] bg-gradient-to-br ${product.gradient} shadow-card`}>
            {/* Texture overlay */}
            <div className="absolute inset-0 bg-noise opacity-[0.04] mix-blend-overlay" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.4),transparent_55%)]" />
            <motion.span
              initial={{ scale: 0.7, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", damping: 12, stiffness: 120, delay: 0.1 }}
              className="relative z-10 text-[13rem] drop-shadow-md"
            >
              {product.emoji}
            </motion.span>
            {product.compareAtPrice && (
              <Badge variant="brand" className="absolute left-4 top-4 px-3 py-1.5 text-sm shadow-pop">
                Save {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
              </Badge>
            )}
            <div className="absolute right-4 top-4 flex gap-2">
              <button className="grid h-10 w-10 place-items-center rounded-full bg-white/90 backdrop-blur transition hover:bg-white">
                <Heart className="h-4 w-4 text-ink-700" />
              </button>
              <button className="grid h-10 w-10 place-items-center rounded-full bg-white/90 backdrop-blur transition hover:bg-white">
                <Share2 className="h-4 w-4 text-ink-700" />
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <button
                key={i}
                className={cn(
                  "group relative grid aspect-square place-items-center overflow-hidden rounded-2xl bg-gradient-to-br text-3xl transition-all duration-300",
                  product.gradient,
                  i === 0
                    ? "ring-2 ring-ink-900 ring-offset-2 ring-offset-white scale-100"
                    : "opacity-50 hover:opacity-100 hover:scale-105"
                )}
              >
                <span className="drop-shadow-sm">{product.emoji}</span>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_50%)]" />
              </button>
            ))}
          </div>
        </motion.div>

        <div className="space-y-5">
          <div>
            <h1 className="font-display text-3xl font-black tracking-tight text-ink-900 sm:text-4xl">
              {product.name}
            </h1>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-display text-3xl font-black text-brand-600">
                {formatCurrency(product.price, store.currency)}
              </span>
              {product.compareAtPrice && (
                <span className="text-lg text-ink-400 line-through">
                  {formatCurrency(product.compareAtPrice, store.currency)}
                </span>
              )}
            </div>
          </div>

          <p className="text-[15px] leading-relaxed text-ink-700">{product.description}</p>

          {product.stock !== null && product.stock <= 10 && (
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700">
              🔥 Only {product.stock} left
            </div>
          )}

          <div>
            <p className="mb-2 text-sm font-bold text-ink-900">Quantity</p>
            <div className="inline-flex items-stretch overflow-hidden rounded-2xl border-2 border-ink-200">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="grid h-12 w-12 place-items-center hover:bg-ink-100"
              >
                <Minus className="h-4 w-4" />
              </button>
              <div className="grid h-12 w-14 place-items-center text-base font-extrabold">{qty}</div>
              <button
                onClick={() => setQty(qty + 1)}
                className="grid h-12 w-12 place-items-center hover:bg-ink-100"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              variant="primary"
              size="xl"
              onClick={handleAdd}
              leftIcon={<ShoppingBag className="h-4 w-4" />}
              className="w-full sm:flex-1"
            >
              Add to cart · {formatCurrency(product.price * qty, store.currency)}
            </Button>
            <Link href={`/${store.slug}/cart`} onClick={handleAdd}>
              <Button variant="brand" size="xl" className="w-full">Buy now</Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4">
            <Perk icon={<Truck className="h-4 w-4" />} title="Same-day delivery" subtitle="Order by 2pm" />
            <Perk icon={<Shield className="h-4 w-4" />} title="Happy or back" subtitle="100% guarantee" />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16 mb-8">
          <h2 className="mb-4 font-display text-2xl font-black tracking-tight text-ink-900">
            You might also love
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/${store.slug}/p/${p.id}`}
                className="group overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft transition hover:-translate-y-1"
              >
                <div className={`grid aspect-square place-items-center bg-gradient-to-br ${p.gradient} text-5xl`}>
                  {p.emoji}
                </div>
                <div className="p-3">
                  <p className="line-clamp-1 text-sm font-bold text-ink-900">{p.name}</p>
                  <p className="text-sm font-extrabold text-brand-600">
                    {formatCurrency(p.price, store.currency)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Perk({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-2xl border border-ink-100 p-3">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-mint-100 text-mint-700">{icon}</span>
      <div>
        <p className="text-xs font-bold text-ink-900">{title}</p>
        <p className="text-[11px] text-ink-500">{subtitle}</p>
      </div>
    </div>
  );
}
