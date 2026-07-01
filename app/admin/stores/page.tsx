import { listAllStores } from "@/lib/admin-data";
import { StoresClient } from "./stores-client";

export const dynamic = "force-dynamic";

export default async function AdminStoresPage() {
  const rows = await listAllStores();
  return (
    <StoresClient
      initial={rows.map((r) => ({
        id: r.store.id,
        name: r.store.name,
        slug: r.store.slug,
        emoji: r.store.emoji,
        published: r.store.published,
        products: r.productCount,
        orders: r.orderCount,
        revenue: r.revenue,
        createdAt: r.createdAt.slice(0, 10),
      }))}
    />
  );
}
