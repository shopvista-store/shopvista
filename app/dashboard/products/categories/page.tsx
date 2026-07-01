import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Tag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { getMyStoreServer, getMyCategories, getMyProducts } from "@/lib/seller-data";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const store = await getMyStoreServer();
  if (!store) redirect("/onboarding");
  const [cats, products] = await Promise.all([
    getMyCategories(store.id),
    getMyProducts(store.id),
  ]);

  function productCount(catId: string) {
    return products.filter((p) => p.categoryId === catId).length;
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/dashboard/products"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to products
        </Link>
        <div className="mt-2">
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
            Categories
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Group your products. Customers can filter by these on your store.
          </p>
        </div>
      </div>

      {cats.length === 0 ? (
        <EmptyState
          icon={<Tag className="h-7 w-7" />}
          title="No categories yet"
          description="Your store starts with one default category. Add more here later."
        />
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y divide-ink-100">
              {cats.map((c) => {
                const count = productCount(c.id);
                return (
                  <div key={c.id} className="flex items-center gap-3 px-5 py-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                      <Tag className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-ink-900">{c.name}</p>
                      <p className="text-xs text-ink-500">
                        {count} product{count === 1 ? "" : "s"}
                      </p>
                    </div>
                    {count > 0 && <Badge variant="default">{count}</Badge>}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
