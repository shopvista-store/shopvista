"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

interface CreateStoreInput {
  name: string;
  slug: string;
  description?: string;
  emoji?: string;
  coverGradient?: string;
  themeColor?: string;
  currency?: string;
  whatsapp?: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  telegram?: string;
  firstProduct?: { name: string; price: number; emoji?: string; gradient?: string };
}

export async function createStoreForCurrentUser(input: CreateStoreInput) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Not signed in" };
  }

  const whatsapp = (input.whatsapp ?? "").replace(/\D/g, "");
  const slug =
    input.slug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 40) || `store-${Date.now()}`;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: store, error } = await (supabase as any)
    .from("stores")
    .insert({
      owner_id: user.id,
      name: input.name,
      slug,
      description: input.description ?? null,
      emoji: input.emoji ?? "🛍️",
      cover_gradient: input.coverGradient ?? "from-brand-300 to-brand-600",
      theme_color: input.themeColor ?? "#12b76a",
      currency: input.currency ?? "USD",
      whatsapp_number: whatsapp ? `+${whatsapp}` : null,
      instagram_handle: input.instagram?.trim().replace(/^@/, "") || null,
      facebook_handle: input.facebook?.trim().replace(/^@/, "") || null,
      tiktok_handle: input.tiktok?.trim().replace(/^@/, "") || null,
      telegram_handle: input.telegram?.trim().replace(/^@/, "") || null,
      published: true,
    })
    .select("id, slug")
    .single();

  if (error || !store) {
    return { error: error?.message ?? "Could not create store" };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (supabase as any).from("categories").insert({
    store_id: store.id,
    name: "Featured",
    slug: "featured",
    position: 0,
  });

  if (input.firstProduct && input.firstProduct.name.trim() && input.firstProduct.price > 0) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any).from("products").insert({
      store_id: store.id,
      name: input.firstProduct.name.trim(),
      description: "",
      price: input.firstProduct.price,
      emoji: input.firstProduct.emoji ?? "📦",
      gradient: input.firstProduct.gradient ?? "from-brand-300 to-brand-600",
      stock: 10,
      active: true,
    });
  }

  revalidatePath("/dashboard");
  return { storeSlug: store.slug as string };
}

export async function startOnboardingRedirect() {
  redirect("/onboarding");
}
