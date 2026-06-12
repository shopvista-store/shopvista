import { NextResponse, type NextRequest } from "next/server";
import { getStripe } from "@/lib/stripe";

/**
 * Creates a Stripe Checkout Session for a storefront order.
 * POST { storeSlug, currency, items: [{name, price, quantity}], success/cancel paths }
 * Returns { url } to redirect the buyer to Stripe-hosted checkout.
 */
export async function POST(request: NextRequest) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: "Payments not configured. Add STRIPE_SECRET_KEY." },
      { status: 400 }
    );
  }

  let body: {
    storeSlug?: string;
    currency?: string;
    items?: { name: string; price: number; quantity: number }[];
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const { storeSlug, currency = "usd", items = [] } = body;
  if (!items.length) {
    return NextResponse.json({ error: "No items" }, { status: 400 });
  }

  const origin = request.headers.get("origin") ?? new URL(request.url).origin;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: items.map((it) => ({
        quantity: it.quantity,
        price_data: {
          currency: currency.toLowerCase(),
          product_data: { name: it.name },
          unit_amount: Math.round(it.price * 100),
        },
      })),
      success_url: `${origin}/${storeSlug ?? ""}?paid=1`,
      cancel_url: `${origin}/${storeSlug ?? ""}/cart`,
    });
    return NextResponse.json({ url: session.url });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Stripe error" },
      { status: 500 }
    );
  }
}
