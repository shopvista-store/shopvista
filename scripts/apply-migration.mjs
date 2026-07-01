import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const sb = createClient(url, key, { auth: { persistSession: false } });

const sqlPath = join(__dirname, "..", "supabase", "migrations", process.argv[2] ?? "0003_app_extras.sql");
const sql = readFileSync(sqlPath, "utf8");
console.log(`Applying ${sqlPath}`);

// Try the official RPC `exec` first; fall back to per-statement via PostgREST? Supabase doesn't expose
// raw SQL via the JS client, so we use the PostgREST `rpc` to a `do $$` block we add ourselves.
// Cleanest path: use the SQL via the REST endpoint /rest/v1/rpc/exec_sql if it exists.
// Most reliable: send via the management Postgres function `sql` if defined. We don't have that.
//
// Workaround: split the SQL into ALTER TABLE statements and run them via separate RPC-less paths.
// Since supabase-js doesn't expose raw SQL, we issue them via the PostgREST `query` extension.
// In practice the simplest is to hit the SQL HTTP endpoint directly with the service key.

const resp = await fetch(`${url}/rest/v1/rpc/exec_sql`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    apikey: key,
    Authorization: `Bearer ${key}`,
  },
  body: JSON.stringify({ sql }),
});

if (resp.ok) {
  console.log("Migration applied via exec_sql RPC.");
} else {
  const text = await resp.text();
  console.log("RPC exec_sql failed (likely not defined). Status:", resp.status);
  console.log(text);
  console.log("\nFalling back: each ALTER TABLE statement via direct PostgREST is not possible.");
  console.log("Please paste the migration into Supabase SQL Editor manually.\n");
  console.log("--- SQL TO PASTE ---");
  console.log(sql);
  console.log("--- END ---");
  process.exit(1);
}
