import { redirect } from "next/navigation";
import { getMyStoreServer } from "@/lib/seller-data";
import { mergeTheme } from "@/lib/storefront-theme";
import { StorefrontEditor } from "./storefront-editor";

export const dynamic = "force-dynamic";

export default async function StorefrontEditorPage() {
  const store = await getMyStoreServer();
  if (!store) redirect("/onboarding");
  const theme = mergeTheme(store.theme as Record<string, unknown> | null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">Storefront</h1>
        <p className="mt-1 text-sm text-ink-500">
          Style your store. Edits go live the moment you save.
        </p>
      </div>

      <StorefrontEditor
        initial={{
          name: store.name,
          slug: store.slug,
          emoji: store.emoji,
          logoUrl: store.logoUrl ?? "",
          coverImageUrl: store.coverImage ?? "",
          themeColor: store.themeColor,
          themeGradient: store.coverGradient,
          description: store.description,
          about: store.about ?? "",
          hours: store.hours ?? "",
          address: store.address ?? "",
          whatsapp: store.whatsappNumber,
          instagram: store.instagramHandle ?? "",
          facebook: store.facebookHandle ?? "",
          tiktok: store.tiktokHandle ?? "",
          telegram: store.telegramHandle ?? "",
          theme,
        }}
      />
    </div>
  );
}
