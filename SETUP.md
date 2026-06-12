# Going live — backend setup

The app runs in **demo mode** with zero config. To make it real (persistent data,
real login, payments), connect the services below. Everything is already coded to
activate the moment the keys are present.

## 1. Supabase — database, auth, storage (required for "real")

1. Create a free project at https://supabase.com.
2. **SQL Editor** → run, in order:
   - `supabase/migrations/0001_init.sql`
   - `supabase/migrations/0002_rls.sql`
3. **Authentication → Providers → Phone** → enable. Add a Twilio/MessageBird
   sender (Supabase has a test mode for development).
4. **Project Settings → API** → copy into `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

Once set: real phone-OTP login, the storefront reads live products/stores, and
checkout writes real orders.

## 2. Stripe — payments (optional)

1. Create an account at https://stripe.com.
2. **Developers → API keys** → copy `STRIPE_SECRET_KEY` and
   `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` into `.env.local`.
3. **Developers → Webhooks** → add endpoint `https://yourdomain.com/api/webhooks/stripe`
   → copy the signing secret into `STRIPE_WEBHOOK_SECRET`.

Once set: choosing "Card" at checkout redirects to Stripe-hosted payment.
Not set: checkout falls back to confirmation + WhatsApp hand-off.

## 3. WhatsApp — needs NO keys

The seller just saves their number in **Settings → Channels**. At checkout the
buyer gets a "message on WhatsApp" hand-off with the order pre-filled
(`wa.me/<number>?text=...`). Works free, today.

For a **two-way in-app inbox** (auto-replies, receiving messages inside the app)
you need the **WhatsApp Business Platform** (Meta Cloud API or Twilio) — a Meta
Business account + app review. That's a separate, heavier integration.

## 4. Instagram / Facebook / TikTok — needs their developer apps

These require a **Meta for Developers** app (IG Graph API / Pages API) or
**TikTok for Developers** app, plus OAuth and platform review on their side.
The "Connect" buttons are wired in the UI; plugging in the OAuth credentials is
the remaining step (and depends on Meta/TikTok approval, which is on their end).

## Deploy

- Use a Node host — **Vercel** is easiest for Next.js (free tier). GoDaddy shared
  hosting won't run it; GoDaddy VPS would.
- Add all the env vars in your host's dashboard, then deploy.
