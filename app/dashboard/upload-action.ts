"use server";

import { createClient } from "@/lib/supabase/server";

interface UploadResult {
  url?: string;
  error?: string;
}

/**
 * Uploads a file to the `store-assets` bucket under <owner_id>/<random>-<name>.
 * Returns the public URL on success. RLS lets any signed-in user upload here.
 */
export async function uploadStoreAsset(formData: FormData): Promise<UploadResult> {
  const file = formData.get("file");
  if (!file || typeof file === "string") {
    return { error: "No file provided" };
  }
  const blob = file as File;
  if (!blob.type.startsWith("image/") && !blob.type.startsWith("video/")) {
    return { error: "Only image or video files are allowed" };
  }
  const MAX = 8 * 1024 * 1024; // 8 MB
  if (blob.size > MAX) {
    return { error: "File must be under 8 MB" };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not signed in" };

  const ext = (blob.name.split(".").pop() || "bin").toLowerCase().replace(/[^\w]/g, "");
  const key = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const arrayBuf = await blob.arrayBuffer();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase.storage as any)
    .from("store-assets")
    .upload(key, arrayBuf, { contentType: blob.type, upsert: false });
  if (error) return { error: error.message };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data } = (supabase.storage as any).from("store-assets").getPublicUrl(key);
  return { url: data?.publicUrl as string };
}
