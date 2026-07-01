"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@supabase/supabase-js";

function adminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase service role not configured");
  return createClient(url, key, { auth: { persistSession: false } });
}

interface AdminCreateStoreInput {
  ownerEmail: string;
  ownerName?: string;
  name: string;
  slug: string;
  emoji?: string;
  whatsapp?: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  telegram?: string;
  description?: string;
  currency?: string;
}

function randomPassword() {
  const chars = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 16; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export async function adminCreateStore(input: AdminCreateStoreInput) {
  if (!input.ownerEmail.trim() || !input.name.trim() || !input.slug.trim()) {
    return { error: "Email, name, and slug are required" };
  }

  const whatsapp = (input.whatsapp ?? "").replace(/\D/g, "");
  if (!whatsapp && !input.instagram?.trim() && !input.facebook?.trim()) {
    return { error: "Connect at least one chat channel (WhatsApp / Instagram / Facebook)" };
  }

  const sb = adminClient();
  const slug = input.slug
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 40);

  // Look up existing user by email, or create one.
  let ownerId: string | null = null;
  let tempPassword: string | null = null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: existing } = await (sb as any).auth.admin.listUsers({ page: 1, perPage: 200 });
  const match = existing?.users?.find(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (u: any) => (u.email ?? "").toLowerCase() === input.ownerEmail.trim().toLowerCase()
  );
  if (match) {
    ownerId = match.id;
  } else {
    tempPassword = randomPassword();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data: created, error: createErr } = await (sb as any).auth.admin.createUser({
      email: input.ownerEmail.trim(),
      password: tempPassword,
      email_confirm: true,
      user_metadata: { full_name: input.ownerName?.trim() ?? "" },
    });
    if (createErr || !created?.user) {
      return { error: createErr?.message ?? "Could not create owner account" };
    }
    ownerId = created.user.id;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (sb as any).from("profiles").upsert({
    id: ownerId,
    full_name: input.ownerName?.trim() ?? null,
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: store, error: storeErr } = await (sb as any)
    .from("stores")
    .insert({
      owner_id: ownerId,
      name: input.name.trim(),
      slug,
      description: input.description?.trim() ?? null,
      emoji: input.emoji ?? "🛍️",
      cover_gradient: "from-brand-300 to-brand-600",
      theme_color: "#12b76a",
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

  if (storeErr || !store) {
    return { error: storeErr?.message ?? "Could not create store" };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (sb as any).from("categories").insert({
    store_id: store.id,
    name: "Featured",
    slug: "featured",
    position: 0,
  });

  revalidatePath("/admin/stores");
  revalidatePath("/admin");
  return { ok: true, slug: store.slug as string, tempPassword };
}

export async function adminDeleteStore(storeId: string) {
  const sb = adminClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (sb as any).from("stores").delete().eq("id", storeId);
  if (error) return { error: error.message };
  revalidatePath("/admin/stores");
  revalidatePath("/admin");
  return { ok: true };
}
