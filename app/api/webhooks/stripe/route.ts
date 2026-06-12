import { NextResponse, type NextRequest } from "next/server";
import { getStripe } from "@/lib/stripe";

/**
 * Stripe webhook receiver. Verifies the signature and reacts to payment events.
 * Set STRIPE_WEBHOOK_SECRET and point your Stripe webhook at /api/webhooks/stripe.
 */
export async function POST(request: NextRequest) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 400 });
  }

  const sig = request.headers.get("stripe-signature");
  const payload = await request.text();
  if (!sig) return NextResponse.json({ error: "Missing signature" }, { status: 400 });

  try {
    const event = stripe.webhooks.constructEvent(payload, sig, secret);
    switch (event.type) {
      case "checkout.session.completed":
        // TODO: mark the matching order as paid in Supabase.
        break;
      default:
        break;
    }
    return NextResponse.json({ received: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Invalid signature" },
      { status: 400 }
    );
  }
}
