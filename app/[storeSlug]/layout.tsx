import { notFound } from "next/navigation";
import { getStoreBySlug } from "@/lib/data";
import { StoreHeader } from "@/components/storefront/store-header";
import { CartButton } from "@/components/storefront/cart-button";

export default async function StoreLayout({
  params,
  children,
}: {
  params: Promise<{ storeSlug: string }>;
  children: React.ReactNode;
}) {
  const { storeSlug } = await params;
  const store = await getStoreBySlug(storeSlug);
  if (!store) notFound();

  return (
    <div className="min-h-screen bg-white">
      <StoreHeader store={store} />
      <main className="pb-32">{children}</main>
      <CartButton store={store} />
    </div>
  );
}
