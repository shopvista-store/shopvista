import { createClient } from "@supabase/supabase-js";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
console.log("url:", url ? "ok" : "MISSING");
console.log("key:", key ? "ok" : "MISSING");
const sb = createClient(url, key, { auth: { persistSession: false } });

const { data: stores, error } = await sb
  .from("stores")
  .select("id, slug, name, owner_id, emoji, whatsapp_number, facebook_handle, instagram_handle")
  .limit(20);
console.log("\nstores:", JSON.stringify(stores, null, 2));
if (error) console.log("stores ERR:", error);

const { data: users, error: uerr } = await sb.auth.admin.listUsers({ page: 1, perPage: 50 });
console.log("\nusers:", users?.users?.map(u => ({ email: u.email, id: u.id })));
if (uerr) console.log("users ERR:", uerr);

const { data: products, error: perr } = await sb.from("products").select("*").limit(20);
console.log("\nproducts:", products);
if (perr) console.log("products ERR:", perr);
