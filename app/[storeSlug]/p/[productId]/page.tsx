import { notFound } from "next/navigation";
import { getStoreBySlug, getStoreProducts } from "@/lib/data";
import { ProductDetail } from "@/components/storefront/product-detail";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ storeSlug: string; productId: string }>;
}) {
  const { storeSlug, productId } = await params;
  const store = await getStoreBySlug(storeSlug);
  if (!store) notFound();
  const products = await getStoreProducts(store.id);
  const product = products.find((p) => p.id === productId);
  if (!product) notFound();
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return <ProductDetail store={store} product={product} related={related} />;
}
