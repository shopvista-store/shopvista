import { DashboardChrome } from "./chrome";
import { getMyStoreServer } from "@/lib/seller-data";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const store = await getMyStoreServer();
  return (
    <DashboardChrome
      storeName={store?.name ?? null}
      storeSlug={store?.slug ?? null}
    >
      {children}
    </DashboardChrome>
  );
}
