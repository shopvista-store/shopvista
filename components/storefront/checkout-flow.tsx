"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Check, MessageCircle, MapPin } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { useCart, useCartHydrated } from "@/lib/cart-store";
import { formatCurrency, cn } from "@/lib/utils";
import type { DemoStore } from "@/lib/demo/data";
import { placeOrder } from "@/app/[storeSlug]/checkout/actions";
import {
  formatOrderMessage,
  whatsappOrderUrl,
  messengerOrderUrl,
  instagramProfileUrl,
} from "@/lib/channel-handoff";

type ChannelKey = "whatsapp" | "messenger" | "instagram";

interface ChannelOption {
  key: ChannelKey;
  label: string;
  hint: string;
  emoji: string;
  className: string;
  url: string | null;
  /** Instagram doesn't accept pre-filled text — we copy to clipboard instead. */
  copyMessageOnSend: boolean;
}

export function CheckoutFlow({ store }: { store: DemoStore }) {
  const router = useRouter();
  const hydrated = useCartHydrated();
  const allItems = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const items = React.useMemo(
    () => allItems.filter((i) => i.storeSlug === store.slug),
    [allItems, store.slug]
  );
  const subtotal = React.useMemo(
    () => items.reduce((s, i) => s + i.price * i.quantity, 0),
    [items]
  );
  const shipping = subtotal > 25 ? 0 : 4;
  const total = subtotal + shipping;

  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [city, setCity] = React.useState("");
  const [zip, setZip] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [submitting, setSubmitting] = React.useState<ChannelKey | null>(null);
  const [done, setDone] = React.useState<{
    orderNumber: string;
    channel: ChannelKey;
    total: number;
    url: string | null;
  } | null>(null);

  function buildChannels(message: string): ChannelOption[] {
    const list: ChannelOption[] = [];
    const wa = whatsappOrderUrl(store, message);
    if (wa) {
      list.push({
        key: "whatsapp",
        label: "WhatsApp",
        hint: "Opens with your order pre-typed",
        emoji: "💬",
        className: "bg-[#25D366] hover:brightness-110 text-white",
        url: wa,
        copyMessageOnSend: false,
      });
    }
    const fb = messengerOrderUrl(store, message);
    if (fb) {
      list.push({
        key: "messenger",
        label: "Messenger",
        hint: "Opens with your order pre-typed",
        emoji: "📨",
        className: "bg-[#0084ff] hover:brightness-110 text-white",
        url: fb,
        copyMessageOnSend: false,
      });
    }
    const ig = instagramProfileUrl(store);
    if (ig) {
      list.push({
        key: "instagram",
        label: "Instagram DM",
        hint: "We'll copy the message — paste it in DMs",
        emoji: "📷",
        className:
          "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 hover:brightness-110 text-white",
        url: ig,
        copyMessageOnSend: true,
      });
    }
    return list;
  }

  function previewMessage(): string {
    return formatOrderMessage(store, {
      orderNumber: "#----",
      customerName: name || "—",
      customerPhone: phone,
      items: items.map((it) => ({ name: it.name, quantity: it.quantity, price: it.price })),
      subtotal,
      shippingFee: shipping,
      total,
      currency: store.currency,
      shippingAddress: { address, city, zip, notes },
    });
  }

  const availableChannels = buildChannels(previewMessage());

  function validate(): boolean {
    if (!name.trim()) {
      toast.error("Please enter your name");
      return false;
    }
    if (!address.trim() || !city.trim()) {
      toast.error("Please enter your delivery location");
      return false;
    }
    return true;
  }

  async function send(channelKey: ChannelKey) {
    if (!validate()) return;
    setSubmitting(channelKey);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedNotes = notes.trim();
    const trimmedAddress = address.trim();
    const trimmedCity = city.trim();
    const trimmedZip = zip.trim();

    const saved = await placeOrder({
      storeId: store.id,
      customerName: trimmedName,
      customerPhone: trimmedPhone,
      shippingAddress: {
        address: trimmedAddress,
        city: trimmedCity,
        zip: trimmedZip,
        notes: trimmedNotes || undefined,
      },
      items: items.map((it) => ({
        productId: it.id,
        name: it.name,
        price: it.price,
        quantity: it.quantity,
      })),
      subtotal,
      shippingFee: shipping,
      total,
      currency: store.currency,
      paymentMethod: `chat:${channelKey}`,
      notes: trimmedNotes || undefined,
    });

    const orderNumber = saved?.orderNumber ?? `#${1000 + Math.floor(Math.random() * 9000)}`;

    const message = formatOrderMessage(store, {
      orderNumber,
      customerName: trimmedName,
      customerPhone: trimmedPhone,
      items: items.map((it) => ({ name: it.name, quantity: it.quantity, price: it.price })),
      subtotal,
      shippingFee: shipping,
      total,
      currency: store.currency,
      shippingAddress: {
        address: trimmedAddress,
        city: trimmedCity,
        zip: trimmedZip,
        notes: trimmedNotes,
      },
    });

    const channels = buildChannels(message);
    const channel = channels.find((c) => c.key === channelKey);

    if (channel?.copyMessageOnSend) {
      try {
        await navigator.clipboard.writeText(message);
        toast.success("Order copied — paste it into the seller's DM");
      } catch {
        toast.message(
          "Couldn't copy automatically — long-press the message on the success screen."
        );
      }
    }

    clear(store.slug);

    if (channel?.url) {
      window.open(channel.url, "_blank", "noopener,noreferrer");
    }

    setDone({
      orderNumber,
      channel: channelKey,
      total,
      url: channel?.url ?? null,
    });
    setSubmitting(null);
  }

  React.useEffect(() => {
    if (hydrated && items.length === 0 && !done) {
      router.push(`/${store.slug}`);
    }
  }, [hydrated, items.length, done, router, store.slug]);

  if (done) {
    return (
      <OrderSuccess
        store={store}
        orderNumber={done.orderNumber}
        channelKey={done.channel}
        url={done.url}
        total={done.total}
        customerPhone={phone}
      />
    );
  }

  if (!hydrated) {
    return (
      <div className="container-page mt-10">
        <div className="h-72 animate-pulse rounded-3xl bg-ink-50" />
      </div>
    );
  }

  if (items.length === 0) return null;

  return (
    <div className="container-page mt-6 max-w-5xl">
      <Link
        href={`/${store.slug}/cart`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to cart
      </Link>

      <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-ink-900 sm:text-4xl">
        Your details
      </h1>
      <p className="mt-1 text-sm text-ink-500">
        Fill in your info, then pick where to send the order. {store.name} replies on the same channel.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-6 space-y-5">
              <div>
                <Label>Full name</Label>
                <Input
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <Label>Phone (optional)</Label>
                <Input
                  type="tel"
                  placeholder="+1 555 123 4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <p className="mt-1 text-xs text-ink-500">
                  Helps the seller reach you if the chat fails.
                </p>
              </div>
              <div className="border-t border-ink-100 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-500">
                  Delivery location
                </p>
              </div>
              <div>
                <Label>Street address</Label>
                <Input
                  leftAdornment={<MapPin className="h-4 w-4" />}
                  placeholder="1234 Sunset Blvd"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label>City</Label>
                  <Input
                    placeholder="Los Angeles"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
                <div>
                  <Label>ZIP / Postal code (optional)</Label>
                  <Input
                    placeholder="90026"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <Label>Notes for the seller (optional)</Label>
                <Textarea
                  rows={2}
                  placeholder="Gate code, building entrance, etc."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="border-t border-ink-100 pt-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-500">
                  Send order via
                </p>

                {availableChannels.length === 0 ? (
                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                    This store hasn't connected a chat channel yet — ask them to add a WhatsApp, Messenger, or Instagram handle.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {availableChannels.map((c) => (
                      <button
                        key={c.key}
                        type="button"
                        onClick={() => send(c.key)}
                        disabled={submitting !== null}
                        className={cn(
                          "group flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left font-bold shadow-pop transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60",
                          c.className
                        )}
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 text-xl backdrop-blur">
                          {c.emoji}
                        </span>
                        <div className="flex-1">
                          <p className="text-[15px] leading-tight">
                            Send via {c.label}
                          </p>
                          <p className="text-[11px] font-medium opacity-80">{c.hint}</p>
                        </div>
                        <span className="text-sm">
                          {submitting === c.key
                            ? "Sending…"
                            : formatCurrency(total, store.currency)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                <p className="text-center text-[11px] text-ink-500">
                  Your order is saved in the seller's dashboard either way.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="h-fit">
          <CardContent className="space-y-3 p-5">
            <h3 className="text-sm font-bold text-ink-900">Order summary</h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {items.map((it) => (
                <div key={it.id} className="flex items-center gap-2.5 text-sm">
                  <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${it.gradient} text-xl`}>
                    {it.emoji}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="line-clamp-1 font-semibold text-ink-900">{it.name}</p>
                    <p className="text-xs text-ink-500">× {it.quantity}</p>
                  </div>
                  <span className="text-sm font-bold text-ink-900">
                    {formatCurrency(it.price * it.quantity, store.currency)}
                  </span>
                </div>
              ))}
            </div>
            <div className="space-y-1.5 border-t border-ink-100 pt-3 text-sm">
              <div className="flex justify-between text-ink-600">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal, store.currency)}</span>
              </div>
              <div className="flex justify-between text-ink-600">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : formatCurrency(shipping, store.currency)}</span>
              </div>
              <div className="flex justify-between border-t border-ink-100 pt-2 text-base font-extrabold">
                <span>Total</span>
                <span>{formatCurrency(total, store.currency)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

const channelMeta: Record<ChannelKey, { label: string; emoji: string; brand: string }> = {
  whatsapp: { label: "WhatsApp", emoji: "💬", brand: "from-mint-400 to-mint-600" },
  messenger: { label: "Messenger", emoji: "📨", brand: "from-sky-400 to-sky-600" },
  instagram: { label: "Instagram", emoji: "📷", brand: "from-purple-500 via-pink-500 to-orange-400" },
};

function OrderSuccess({
  store,
  orderNumber,
  channelKey,
  url,
  total,
  customerPhone,
}: {
  store: DemoStore;
  orderNumber: string;
  channelKey: ChannelKey;
  url: string | null;
  total: number;
  customerPhone: string;
}) {
  const meta = channelMeta[channelKey];

  return (
    <div className="container-page mt-16 max-w-lg">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 18, stiffness: 220 }}
        className="overflow-hidden rounded-4xl border border-ink-100 bg-white shadow-card"
      >
        <div className={`relative bg-gradient-to-br ${meta.brand} p-8 text-center text-white`}>
          <div className="absolute inset-0 bg-noise opacity-[0.06]" />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2, damping: 14 }}
            className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-white/20 backdrop-blur text-2xl"
          >
            {meta.emoji}
          </motion.div>
          <h1 className="relative mt-4 font-display text-3xl font-black">
            Sent to {meta.label} 🎉
          </h1>
          <p className="relative mt-1 text-sm text-white/85">
            {channelKey === "instagram"
              ? "We copied the order — paste it in the seller's DM."
              : "We opened the chat with your order pre-typed. Hit send to confirm."}
          </p>
        </div>
        <div className="p-6">
          <div className="rounded-2xl bg-ink-50 p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-600">Order</span>
              <span className="font-bold text-ink-900">{orderNumber}</span>
            </div>
            <div className="mt-1 flex justify-between">
              <span className="text-ink-600">Total</span>
              <span className="font-bold text-ink-900">{formatCurrency(total, store.currency)}</span>
            </div>
            {customerPhone && (
              <div className="mt-1 flex justify-between">
                <span className="text-ink-600">Contact</span>
                <span className="font-bold text-ink-900">{customerPhone}</span>
              </div>
            )}
          </div>

          {url && (
            <a href={url} target="_blank" rel="noopener noreferrer" className="mt-4 block">
              <Button variant="brand" size="lg" className="w-full" leftIcon={<MessageCircle className="h-4 w-4" />}>
                Open {meta.label} again
              </Button>
            </a>
          )}

          <Link href={`/${store.slug}`} className="mt-2 block">
            <Button variant="outline" size="md" className="w-full">
              <Check className="h-4 w-4 mr-2" />
              Keep shopping
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
