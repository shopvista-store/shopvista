import { redirect } from "next/navigation";
import { getMyStoreServer } from "@/lib/seller-data";
import { ChannelsClient } from "./channels-client";

export const dynamic = "force-dynamic";

export default async function ChannelsPage() {
  const store = await getMyStoreServer();
  if (!store) redirect("/onboarding");
  return (
    <ChannelsClient
      initial={{
        storeSlug: store.slug,
        whatsapp: store.whatsappNumber ?? "",
        instagram: store.instagramHandle ?? "",
        facebook: store.facebookHandle ?? "",
        tiktok: store.tiktokHandle ?? "",
        telegram: store.telegramHandle ?? "",
      }}
    />
  );
}
