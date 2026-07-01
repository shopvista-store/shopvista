"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export interface ProductInput {
  id?: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number | null;
  stock: number | null;
  emoji: string;
  gradient: string;
  categoryId?: string | null;
  active: boolean;
}

async function getUserStoreId(): Promise<string | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data } = await (supabase as any)
    .from("stores")
    .select("id")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  return data?.id ?? null;
}

export async function saveProduct(input: ProductInput) {
  const supabase = await createClient();
  const storeId = await getUserStoreId();
  if (!storeId) return { error: "No store yet" };

  const row = {
    store_id: storeId,
    name: input.name,
    description: input.description,
    price: input.price,
    compare_at_price: input.compareAtPrice ?? null,
    stock: input.stock,
    emoji: input.emoji,
    gradient: input.gradient,
    category_id: input.categoryId || null,
    active: input.active,
  };

  if (input.id) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any).from("products").update(row).eq("id", input.id);
    if (error) return { error: error.message };
  } else {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any).from("products").insert(row);
    if (error) return { error: error.message };
  }
  revalidatePath("/dashboard/products");
  revalidatePath("/dashboard/inventory");
  return { ok: true };
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any).from("products").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/dashboard/products");
  return { ok: true };
}

export async function setOrderStatus(
  id: string,
  status: "pending" | "confirmed" | "preparing" | "shipped" | "delivered" | "cancelled"
) {
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any).from("orders").update({ status }).eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/dashboard/orders");
  revalidatePath("/dashboard");
  return { ok: true };
}

export interface StoreSettingsInput {
  name: string;
  slug: string;
  description: string;
  emoji?: string;
  themeColor?: string;
  currency?: string;
  whatsapp?: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  telegram?: string;
  published?: boolean;
}

export interface StorefrontEditInput {
  logoUrl?: string;
  coverImageUrl?: string;
  coverVideoUrl?: string;
  themeColor?: string;
  themeGradient?: string;
  about?: string;
  hours?: string;
  address?: string;
  theme?: Record<string, unknown>;
}

export async function saveStorefrontTheme(input: StorefrontEditInput) {
  const supabase = await createClient();
  const storeId = await getUserStoreId();
  if (!storeId) return { error: "No store yet" };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const patch: Record<string, any> = {};
  if (input.logoUrl !== undefined) patch.logo_url = input.logoUrl || null;
  if (input.coverImageUrl !== undefined) patch.cover_url = input.coverImageUrl || null;
  if (input.themeColor !== undefined) patch.theme_color = input.themeColor;
  if (input.themeGradient !== undefined) patch.cover_gradient = input.themeGradient;
  if (input.about !== undefined) patch.about = input.about || null;
  if (input.hours !== undefined) patch.hours = input.hours || null;
  if (input.address !== undefined) patch.address = input.address || null;
  if (input.theme !== undefined) patch.theme = input.theme;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any).from("stores").update(patch).eq("id", storeId);
  if (error) return { error: error.message };
  revalidatePath("/dashboard/storefront");
  revalidatePath("/dashboard");
  return { ok: true };
}

export interface ChannelsInput {
  whatsapp?: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  telegram?: string;
}

export async function saveChannels(input: ChannelsInput) {
  const supabase = await createClient();
  const storeId = await getUserStoreId();
  if (!storeId) return { error: "No store yet" };

  const whatsapp = (input.whatsapp ?? "").replace(/\D/g, "");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const patch: Record<string, any> = {};
  if (input.whatsapp !== undefined) patch.whatsapp_number = whatsapp ? `+${whatsapp}` : null;
  if (input.instagram !== undefined) patch.instagram_handle = input.instagram?.trim().replace(/^@/, "") || null;
  if (input.facebook !== undefined) patch.facebook_handle = input.facebook?.trim().replace(/^@/, "").replace(/^\//, "") || null;
  if (input.tiktok !== undefined) patch.tiktok_handle = input.tiktok?.trim().replace(/^@/, "") || null;
  if (input.telegram !== undefined) patch.telegram_handle = input.telegram?.trim().replace(/^@/, "") || null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any).from("stores").update(patch).eq("id", storeId);
  if (error) return { error: error.message };
  revalidatePath("/dashboard/channels");
  revalidatePath("/dashboard/settings");
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function saveStoreSettings(input: StoreSettingsInput) {
  const supabase = await createClient();
  const storeId = await getUserStoreId();
  if (!storeId) return { error: "No store yet" };

  const whatsapp = (input.whatsapp ?? "").replace(/\D/g, "");
  const slug = input.slug
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 40);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from("stores")
    .update({
      name: input.name,
      slug,
      description: input.description,
      emoji: input.emoji ?? undefined,
      theme_color: input.themeColor ?? undefined,
      currency: input.currency ?? undefined,
      whatsapp_number: whatsapp ? `+${whatsapp}` : null,
      instagram_handle: input.instagram?.trim().replace(/^@/, "") || null,
      facebook_handle: input.facebook?.trim().replace(/^@/, "") || null,
      tiktok_handle: input.tiktok?.trim().replace(/^@/, "") || null,
      telegram_handle: input.telegram?.trim().replace(/^@/, "") || null,
      published: input.published ?? undefined,
    })
    .eq("id", storeId);
  if (error) return { error: error.message };
  revalidatePath("/dashboard/settings");
  revalidatePath("/dashboard");
  return { ok: true };
}
