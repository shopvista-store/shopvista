/**
 * Free messaging hand-off for storefront orders.
 * Generates deep links to WhatsApp / Messenger / Instagram with the order
 * pre-filled, so the buyer hits "send" and the seller receives a normal chat.
 * No API, no cost, scales to unlimited stores.
 */

import type { DemoStore } from "@/lib/demo/data";

export interface OrderForHandoff {
  orderNumber: string;
  customerName: string;
  customerPhone?: string;
  items: { name: string; quantity: number; price: number }[];
  subtotal: number;
  shippingFee: number;
  total: number;
  currency: string;
  shippingAddress?: { address: string; city: string; zip: string; notes?: string };
}

/** Build a readable order summary suitable for any chat app. */
export function formatOrderMessage(store: DemoStore, order: OrderForHandoff): string {
  const lines: string[] = [];
  lines.push(`🛍️ *New order ${order.orderNumber}* · ${store.name}`);
  lines.push("");
  lines.push(`👤 ${order.customerName}`);
  if (order.customerPhone) lines.push(`📞 ${order.customerPhone}`);
  if (order.shippingAddress?.address) {
    const a = order.shippingAddress;
    lines.push(`📍 ${a.address}, ${a.city} ${a.zip}`);
  }
  lines.push("");
  lines.push("*Items*");
  for (const it of order.items) {
    lines.push(`• ${it.quantity}× ${it.name} — ${formatPrice(it.price * it.quantity, order.currency)}`);
  }
  lines.push("");
  lines.push(`Subtotal: ${formatPrice(order.subtotal, order.currency)}`);
  if (order.shippingFee > 0) lines.push(`Shipping: ${formatPrice(order.shippingFee, order.currency)}`);
  lines.push(`*Total: ${formatPrice(order.total, order.currency)}*`);
  if (order.shippingAddress?.notes) {
    lines.push("");
    lines.push(`Note: ${order.shippingAddress.notes}`);
  }
  return lines.join("\n");
}

function formatPrice(n: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency || "USD",
    minimumFractionDigits: n % 1 === 0 ? 0 : 2,
  }).format(n);
}

/** Strip everything but digits from a phone number for wa.me URLs. */
export function normalizePhone(raw: string): string {
  return (raw ?? "").replace(/\D/g, "");
}

/** Build a wa.me deep link with the order pre-filled. */
export function whatsappOrderUrl(store: DemoStore, message: string): string | null {
  const num = normalizePhone(store.whatsappNumber || "");
  if (!num) return null;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

/** Build a m.me (Messenger) deep link with the order pre-filled. */
export function messengerOrderUrl(store: DemoStore, message: string): string | null {
  const handle = (store.facebookHandle || "").trim().replace(/^@/, "");
  if (!handle) return null;
  return `https://m.me/${handle}?text=${encodeURIComponent(message)}`;
}

/** Instagram doesn't allow pre-filled text — we just open the profile DMs. */
export function instagramProfileUrl(store: DemoStore): string | null {
  const handle = (store.instagramHandle || "").trim().replace(/^@/, "");
  if (!handle) return null;
  return `https://instagram.com/${handle}`;
}

/** Pick the best available channel given what the seller has connected. */
export function pickPrimaryChannel(store: DemoStore): "whatsapp" | "messenger" | "instagram" | null {
  if (store.whatsappNumber) return "whatsapp";
  if (store.facebookHandle) return "messenger";
  if (store.instagramHandle) return "instagram";
  return null;
}
