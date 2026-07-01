import { createClient } from "@supabase/supabase-js";
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const { data: users } = await sb.auth.admin.listUsers({ page: 1, perPage: 200 });
const email = process.argv[2];
if (!email) { console.log("usage: node cleanup-test-user.mjs <email>"); process.exit(1); }
const match = users.users.find(u => (u.email ?? "").toLowerCase() === email.toLowerCase());
if (!match) { console.log("not found"); process.exit(0); }
const { error } = await sb.auth.admin.deleteUser(match.id);
if (error) console.log("delete err:", error);
else console.log("deleted", match.email);
