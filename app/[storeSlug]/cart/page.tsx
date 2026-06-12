import { notFound } from "next/navigation";
import { getStoreBySlug } from "@/lib/data";
import { CartView } from "@/components/storefront/cart-view";

export default async function CartPage({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  const store = await getStoreBySlug(storeSlug);
  if (!store) notFound();
  return <CartView store={store} />;
}
