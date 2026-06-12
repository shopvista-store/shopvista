import { notFound } from "next/navigation";
import { getStoreBySlug } from "@/lib/data";
import { CheckoutFlow } from "@/components/storefront/checkout-flow";

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  const store = await getStoreBySlug(storeSlug);
  if (!store) notFound();
  return <CheckoutFlow store={store} />;
}
