import Link from "next/link";
import { ArrowLeft, Package } from "lucide-react";
import { ProductForm } from "@/components/dashboard/product-form";
import { EmptyState } from "@/components/ui/empty-state";
import { getMyStoreServer, getMyProducts, getMyCategories } from "@/lib/seller-data";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const store = await getMyStoreServer();
  if (!store) {
    return (
      <EmptyState
        icon={<Package className="h-7 w-7" />}
        title="No store yet"
        description="Create one in onboarding first."
      />
    );
  }
  const [products, categories] = await Promise.all([
    getMyProducts(store.id),
    getMyCategories(store.id),
  ]);
  const product = products.find((p) => p.id === id);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/dashboard/products"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to products
        </Link>
        <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-ink-900">
          Edit product
        </h1>
      </div>
      {!product ? (
        <EmptyState
          icon={<Package className="h-7 w-7" />}
          title="Product not found"
          description="It may have been deleted."
        />
      ) : (
        <ProductForm initial={product} categories={categories} />
      )}
    </div>
  );
}
