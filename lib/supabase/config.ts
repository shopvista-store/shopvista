/** True when real Supabase env vars are present (i.e. not demo mode). */
export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

/** True when Stripe is configured for live payments. */
export function isStripeConfigured() {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}
