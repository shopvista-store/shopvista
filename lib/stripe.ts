import "server-only";
import Stripe from "stripe";

let _stripe: Stripe | null = null;

/** Lazily-created Stripe client. Returns null when not configured. */
export function getStripe(): Stripe | null {
  if (!process.env.STRIPE_SECRET_KEY) return null;
  if (!_stripe) {
    // Use the account's default API version (avoids pinning to an SDK-specific string).
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  }
  return _stripe;
}
