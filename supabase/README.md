# ohp · Supabase setup

Two ways to spin this up.

## Option A — Supabase Cloud (fastest)

1. Create a project at https://supabase.com.
2. Copy your `URL`, `anon key`, and `service role key` into `.env.local`.
3. In the dashboard, open **SQL Editor** and run:
   - `migrations/0001_init.sql`
   - `migrations/0002_rls.sql`
4. Enable **Phone Auth** under Authentication → Providers. Connect a Twilio or MessageBird account (Supabase has a free test mode).

## Option B — Local Supabase

```bash
npx supabase init
npx supabase start
npx supabase db push
```

## Generating types

After your schema is live, regenerate the TS types:

```bash
npx supabase gen types typescript --project-id <your-project-id> \
  > lib/supabase/types.ts
```

## Demo mode

If you don't set `NEXT_PUBLIC_SUPABASE_URL`, the app runs in demo mode:

- OTP is mocked — use code `123456` to log in.
- Demo store data is served from `lib/demo/data.ts`.

This makes the UI fully clickable without any backend setup.
