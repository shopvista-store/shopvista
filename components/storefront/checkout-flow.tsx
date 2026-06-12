"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check, MessageCircle, Send, CreditCard, Banknote, MapPin, Truck } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { useCart } from "@/lib/cart-store";
import { formatCurrency, cn } from "@/lib/utils";
import type { DemoStore } from "@/lib/demo/data";
import { placeOrder } from "@/app/[storeSlug]/checkout/actions";

type Step = "contact" | "shipping" | "payment" | "review";

const steps: { key: Step; label: string }[] = [
  { key: "contact", label: "Contact" },
  { key: "shipping", label: "Shipping" },
  { key: "payment", label: "Payment" },
  { key: "review", label: "Review" },
];

export function CheckoutFlow({ store }: { store: DemoStore }) {
  const router = useRouter();
  const items = useCart((s) => s.itemsByStore(store.slug));
  const subtotal = useCart((s) => s.totalByStore(store.slug));
  const clear = useCart((s) => s.clear);
  const shipping = subtotal > 25 ? 0 : 4;
  const total = subtotal + shipping;

  const [step, setStep] = React.useState<Step>("contact");
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [city, setCity] = React.useState("");
  const [zip, setZip] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [payment, setPayment] = React.useState<"card" | "cod" | "transfer">("card");
  const [submitting, setSubmitting] = React.useState(false);
  const [done, setDone] = React.useState<string | null>(null);

  const stepIdx = steps.findIndex((s) => s.key === step);

  function next() {
    if (step === "contact" && (!name || !phone)) {
      toast.error("Name and phone are required");
      return;
    }
    if (step === "shipping" && (!address || !city)) {
      toast.error("Add a shipping address");
      return;
    }
    setStep(steps[Math.min(stepIdx + 1, steps.length - 1)].key);
  }

  function back() {
    setStep(steps[Math.max(stepIdx - 1, 0)].key);
  }

  async function submit() {
    setSubmitting(true);
    try {
      // 1. Persist the order (Supabase when configured, demo otherwise).
      const order = await placeOrder({
        storeId: store.id,
        customerName: name,
        customerPhone: phone,
        customerEmail: email || undefined,
        shippingAddress: { address, city, zip, notes },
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
        paymentMethod: payment,
        notes,
      });

      // 2. Card payment → try Stripe Checkout (redirects offsite if configured).
      if (payment === "card") {
        try {
          const res = await fetch("/api/checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              storeSlug: store.slug,
              currency: store.currency,
              items: items.map((it) => ({ name: it.name, price: it.price, quantity: it.quantity })),
            }),
          });
          if (res.ok) {
            const { url } = await res.json();
            if (url) {
              clear(store.slug);
              window.location.href = url;
              return;
            }
          }
        } catch {
          // Stripe not configured / failed — fall through to confirmation.
        }
      }

      // 3. Otherwise show confirmation + WhatsApp hand-off.
      const orderNumber = order?.orderNumber ?? `#${1043 + Math.floor(Math.random() * 100)}`;
      setDone(orderNumber);
      clear(store.slug);
    } catch {
      toast.error("Couldn't place the order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  React.useEffect(() => {
    if (items.length === 0 && !done) {
      router.push(`/${store.slug}`);
    }
  }, [items.length, done, router, store.slug]);

  if (done) {
    return <OrderSuccess store={store} orderNumber={done} total={total} customerName={name} customerPhone={phone} />;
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
        Checkout
      </h1>

      {/* Step indicator */}
      <div className="mt-5 flex items-center gap-2">
        {steps.map((s, i) => {
          const done = i < stepIdx;
          const current = i === stepIdx;
          return (
            <React.Fragment key={s.key}>
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "grid h-7 w-7 place-items-center rounded-full text-xs font-bold transition",
                    done || current
                      ? "bg-gradient-to-br from-brand-400 to-brand-600 text-white"
                      : "bg-ink-100 text-ink-500"
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
                </span>
                <span
                  className={cn(
                    "hidden text-xs font-bold sm:inline",
                    current ? "text-ink-900" : "text-ink-500"
                  )}
                >
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={cn("h-0.5 flex-1 rounded-full", i < stepIdx ? "bg-brand-500" : "bg-ink-200")} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                >
                  {step === "contact" && (
                    <div className="space-y-4">
                      <h2 className="text-lg font-bold text-ink-900">Who should we send updates to?</h2>
                      <div>
                        <Label>Full name</Label>
                        <Input placeholder="Mia Tran" value={name} onChange={(e) => setName(e.target.value)} />
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <Label>Phone</Label>
                          <Input
                            type="tel"
                            placeholder="+1 555 123 4567"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>Email (optional)</Label>
                          <Input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {step === "shipping" && (
                    <div className="space-y-4">
                      <h2 className="text-lg font-bold text-ink-900">Where should we ship it?</h2>
                      <div>
                        <Label>Address</Label>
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
                          <Input placeholder="Los Angeles" value={city} onChange={(e) => setCity(e.target.value)} />
                        </div>
                        <div>
                          <Label>ZIP / Postal code</Label>
                          <Input placeholder="90026" value={zip} onChange={(e) => setZip(e.target.value)} />
                        </div>
                      </div>
                      <div>
                        <Label>Notes (optional)</Label>
                        <Textarea
                          rows={2}
                          placeholder="Leave at front door, gate code, etc."
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  {step === "payment" && (
                    <div className="space-y-4">
                      <h2 className="text-lg font-bold text-ink-900">How would you like to pay?</h2>
                      <div className="space-y-2">
                        <PaymentOption
                          icon={<CreditCard className="h-4 w-4" />}
                          title="Card"
                          subtitle="Visa, Mastercard, Apple Pay, Google Pay"
                          checked={payment === "card"}
                          onSelect={() => setPayment("card")}
                        />
                        <PaymentOption
                          icon={<Banknote className="h-4 w-4" />}
                          title="Cash on delivery"
                          subtitle="Pay when it arrives"
                          checked={payment === "cod"}
                          onSelect={() => setPayment("cod")}
                        />
                        <PaymentOption
                          icon={<Truck className="h-4 w-4" />}
                          title="Bank transfer"
                          subtitle="Instructions emailed to you"
                          checked={payment === "transfer"}
                          onSelect={() => setPayment("transfer")}
                        />
                      </div>
                    </div>
                  )}

                  {step === "review" && (
                    <div className="space-y-4">
                      <h2 className="text-lg font-bold text-ink-900">Quick review</h2>
                      <ReviewBlock title="Contact" onEdit={() => setStep("contact")}>
                        {name} · {phone}
                        {email && <span className="block">{email}</span>}
                      </ReviewBlock>
                      <ReviewBlock title="Shipping" onEdit={() => setStep("shipping")}>
                        {address}, {city} {zip}
                        {notes && <span className="block italic text-ink-500">"{notes}"</span>}
                      </ReviewBlock>
                      <ReviewBlock title="Payment" onEdit={() => setStep("payment")}>
                        {payment === "card" ? "Card" : payment === "cod" ? "Cash on delivery" : "Bank transfer"}
                      </ReviewBlock>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex items-center justify-between border-t border-ink-100 pt-5">
                {stepIdx > 0 ? (
                  <Button variant="ghost" onClick={back}>← Back</Button>
                ) : (
                  <span />
                )}
                {step !== "review" ? (
                  <Button variant="brand" onClick={next}>
                    Continue
                  </Button>
                ) : (
                  <Button variant="brand" size="lg" loading={submitting} onClick={submit}>
                    Place order · {formatCurrency(total, store.currency)}
                  </Button>
                )}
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

function PaymentOption({
  icon,
  title,
  subtitle,
  checked,
  onSelect,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  checked: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        "flex w-full items-center gap-3 rounded-2xl border-2 p-3 text-left transition",
        checked ? "border-ink-900 bg-ink-50/50" : "border-ink-200 hover:border-ink-300"
      )}
    >
      <span className={cn(
        "grid h-10 w-10 place-items-center rounded-xl",
        checked ? "bg-ink-900 text-white" : "bg-ink-100 text-ink-700"
      )}>
        {icon}
      </span>
      <div className="flex-1">
        <p className="text-sm font-bold text-ink-900">{title}</p>
        <p className="text-xs text-ink-500">{subtitle}</p>
      </div>
      <span className={cn(
        "grid h-5 w-5 place-items-center rounded-full border-2",
        checked ? "border-ink-900 bg-ink-900 text-white" : "border-ink-300"
      )}>
        {checked && <Check className="h-3 w-3" strokeWidth={3} />}
      </span>
    </button>
  );
}

function ReviewBlock({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between rounded-2xl border border-ink-100 p-3">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-ink-500">{title}</p>
        <div className="mt-1 text-sm text-ink-900">{children}</div>
      </div>
      <button onClick={onEdit} className="text-xs font-bold text-brand-600 hover:text-brand-700">
        Edit
      </button>
    </div>
  );
}

function OrderSuccess({
  store,
  orderNumber,
  total,
  customerName,
  customerPhone,
}: {
  store: DemoStore;
  orderNumber: string;
  total: number;
  customerName: string;
  customerPhone: string;
}) {
  const waLink = store.whatsappNumber
    ? `https://wa.me/${store.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
        `Hi! I just placed order ${orderNumber} for ${formatCurrency(total)}. Looking forward to it!`
      )}`
    : null;
  const tgLink = store.telegramHandle ? `https://t.me/${store.telegramHandle}` : null;

  return (
    <div className="container-page mt-16 max-w-lg">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 18, stiffness: 220 }}
        className="overflow-hidden rounded-4xl border border-ink-100 bg-white shadow-card"
      >
        <div className="relative bg-gradient-to-br from-mint-400 via-mint-500 to-mint-600 p-8 text-center text-white">
          <div className="absolute inset-0 bg-noise opacity-[0.06]" />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2, damping: 14 }}
            className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-white/20 backdrop-blur"
          >
            <Check className="h-8 w-8" strokeWidth={3} />
          </motion.div>
          <h1 className="relative mt-4 font-display text-3xl font-black">Order placed! 🎉</h1>
          <p className="relative mt-1 text-sm text-white/85">
            We've sent the details to {customerPhone}.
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
          </div>

          {(waLink || tgLink) && (
            <>
              <p className="mt-5 text-center text-sm font-bold text-ink-900">
                Reach the seller directly
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {waLink && (
                  <a href={waLink} target="_blank" rel="noopener noreferrer">
                    <Button variant="mint" size="md" className="w-full" leftIcon={<MessageCircle className="h-4 w-4" />}>
                      WhatsApp
                    </Button>
                  </a>
                )}
                {tgLink && (
                  <a href={tgLink} target="_blank" rel="noopener noreferrer">
                    <Button variant="primary" size="md" className="w-full bg-sky-500 hover:bg-sky-600" leftIcon={<Send className="h-4 w-4" />}>
                      Telegram
                    </Button>
                  </a>
                )}
              </div>
            </>
          )}

          <Link href={`/${store.slug}`} className="mt-4 block">
            <Button variant="outline" size="md" className="w-full">
              Keep shopping
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
