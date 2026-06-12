import { notFound } from "next/navigation";
import { getStoreBySlug, getStoreProducts, getStoreCategories } from "@/lib/data";
import { StorefrontGrid } from "@/components/storefront/storefront-grid";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  const store = await getStoreBySlug(storeSlug);
  if (!store) return {};
  return {
    title: `${store.name} — ohp`,
    description: store.description,
  };
}

export default async function StorefrontPage({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  const store = await getStoreBySlug(storeSlug);
  if (!store) notFound();
  const [categories, products] = await Promise.all([
    getStoreCategories(store.id),
    getStoreProducts(store.id),
  ]);

  return (
    <div className="container-page mt-8 sm:mt-10">
      <StorefrontGrid store={store} categories={categories} products={products} />
    </div>
  );
}
