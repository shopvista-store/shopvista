import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus, Tag, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { getMyStoreServer, getMyProducts } from "@/lib/seller-data";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const store = await getMyStoreServer();
  if (!store) redirect("/onboarding");
  const products = await getMyProducts(store.id);
  const currency = store.currency;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
            Products
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            {products.length} item{products.length === 1 ? "" : "s"} · {products.filter((p) => p.active).length} live
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/products/categories">
            <Button variant="outline" size="md" leftIcon={<Tag className="h-3.5 w-3.5" />}>
              Manage categories
            </Button>
          </Link>
          <Link href="/dashboard/products/new">
            <Button variant="brand" size="md" leftIcon={<Plus className="h-3.5 w-3.5" />}>
              Add product
            </Button>
          </Link>
        </div>
      </div>

      {products.length === 0 ? (
        <EmptyState
          icon={<Package className="h-7 w-7" />}
          title="No products yet"
          description="Add your first product to start selling."
          action={
            <Link href="/dashboard/products/new">
              <Button variant="brand" leftIcon={<Plus className="h-3.5 w-3.5" />}>
                Add product
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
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
              </div>
              <div className="p-3.5">
                <p className="line-clamp-1 text-[15px] font-bold text-ink-900">{p.name}</p>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-base font-extrabold text-ink-900">
                    {formatCurrency(p.price, currency)}
                  </span>
                  {p.compareAtPrice && (
                    <span className="text-xs text-ink-400 line-through">
                      {formatCurrency(p.compareAtPrice, currency)}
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
      )}
    </div>
  );
}
