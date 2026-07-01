import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductForm } from "@/components/dashboard/product-form";
import { getMyStoreServer, getMyCategories } from "@/lib/seller-data";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const store = await getMyStoreServer();
  const categories = store ? await getMyCategories(store.id) : [];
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
          Add a product
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Photos, price, and a name is all you need. The rest is bonus.
        </p>
      </div>

      <ProductForm categories={categories} />
    </div>
  );
}
