import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductForm } from "@/components/dashboard/product-form";
import { demoProducts } from "@/lib/demo/data";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = demoProducts.find((p) => p.id === id);
  if (!product) notFound();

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
      <ProductForm initial={product} />
    </div>
  );
}
