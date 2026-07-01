import { redirect } from "next/navigation";
import { getMyStoreServer } from "@/lib/seller-data";
import { SettingsForm } from "./settings-form";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const store = await getMyStoreServer();
  if (!store) redirect("/onboarding");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">Settings</h1>
        <p className="mt-1 text-sm text-ink-500">
          Configure your store, channels, and visibility.
        </p>
      </div>
      <SettingsForm
        initial={{
          name: store.name,
          slug: store.slug,
          description: store.description,
          whatsapp: store.whatsappNumber,
          instagram: store.instagramHandle ?? "",
          facebook: store.facebookHandle ?? "",
          tiktok: store.tiktokHandle ?? "",
          telegram: store.telegramHandle ?? "",
          currency: store.currency,
          published: store.published,
          emoji: store.emoji,
          themeColor: store.themeColor,
        }}
      />
    </div>
  );
}
