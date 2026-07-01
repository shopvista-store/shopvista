"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, Sparkles, ExternalLink, LayoutDashboard, Store } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { slugify } from "@/lib/my-store";
import { createStoreForCurrentUser } from "@/app/onboarding/actions";

const GRADIENTS = [
  { id: "green", cls: "from-brand-300 to-brand-600", color: "#12b76a" },
  { id: "sky", cls: "from-sky-300 to-sky-600", color: "#0ea5e9" },
  { id: "rose", cls: "from-rose-300 to-rose-600", color: "#f43f5e" },
  { id: "amber", cls: "from-butter-300 to-orange-500", color: "#f59e0b" },
  { id: "violet", cls: "from-violet-300 to-violet-600", color: "#8b5cf6" },
  { id: "ink", cls: "from-ink-600 to-ink-900", color: "#101828" },
];

const STORE_EMOJIS = ["🛍️", "🧁", "☕", "🌿", "👕", "💅", "🍔", "📸", "🎨", "🎧", "🐾", "💐"];
const PRODUCT_EMOJIS = ["🧁", "☕", "🍓", "🍪", "🧋", "👕", "🌿", "💄", "🎨", "📦", "🍔", "🍰"];
const CATEGORIES = ["Food & drink", "Fashion", "Beauty", "Services", "Art & crafts", "Other"];

const STEPS = ["Your store", "Make it yours", "First product", "Go live"];

export function OnboardingFlow() {
  const router = useRouter();
  const [step, setStep] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const [creating, setCreating] = React.useState(false);

  // form state
  const [name, setName] = React.useState("");
  const [category, setCategory] = React.useState(CATEGORIES[0]);
  const [bio, setBio] = React.useState("");
  const [whatsapp, setWhatsapp] = React.useState("");
  const [grad, setGrad] = React.useState(GRADIENTS[0]);
  const [emoji, setEmoji] = React.useState(STORE_EMOJIS[0]);
  const [pName, setPName] = React.useState("");
  const [pPrice, setPPrice] = React.useState("");
  const [pEmoji, setPEmoji] = React.useState(PRODUCT_EMOJIS[0]);

  const slug = slugify(name) || "my-store";
  const hasProduct = pName.trim().length > 0 && pPrice.trim().length > 0;
  // Minimum 7 digits — covers every real country code + number length.
  const waDigits = whatsapp.replace(/\D/g, "");
  const waValid = waDigits.length >= 7;

  function next() {
    if (step === 0) {
      if (!name.trim()) {
        toast.error("Give your store a name");
        return;
      }
      if (!waValid) {
        toast.error("Add a valid WhatsApp number — buyers send orders here");
        return;
      }
    }
    if (step === 2 && !hasProduct) {
      toast.error("Add a product, or tap Skip for now");
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }
  function skipProduct() {
    // Clear any half-entered product and jump to review.
    setPName("");
    setPPrice("");
    setStep(3);
  }
  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function createStore() {
    setCreating(true);
    const res = await createStoreForCurrentUser({
      name: name.trim(),
      slug,
      description: bio.trim() || `${category} · made with ohp`,
      emoji,
      themeColor: grad.color,
      coverGradient: grad.cls,
      currency: "USD",
      whatsapp: waDigits,
      firstProduct: hasProduct
        ? {
            name: pName.trim(),
            price: parseFloat(pPrice) || 0,
            emoji: pEmoji,
            gradient: grad.cls,
          }
        : undefined,
    });
    setCreating(false);
    if ("error" in res && res.error) {
      toast.error(res.error);
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <Success
        name={name.trim()}
        slug={slug}
        emoji={emoji}
        grad={grad.cls}
        productName={pName.trim()}
        productPrice={parseFloat(pPrice) || 0}
        productEmoji={pEmoji}
        onDashboard={() => router.push("/dashboard")}
      />
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-ink-50">
      {/* soft backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute -right-10 top-1/3 h-80 w-80 rounded-full bg-butter-200/40 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-6 sm:px-6">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-brand-500 shadow-pop">
              <span className="text-base font-black text-white">o</span>
            </div>
            <span className="text-lg font-extrabold tracking-tight text-ink-900">ohp</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">
            <Sparkles className="h-3 w-3" /> Free trial · no email
          </span>
        </div>

        {/* Progress */}
        <div className="mt-6">
          <div className="flex items-center gap-2">
            {STEPS.map((s, i) => (
              <React.Fragment key={s}>
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "grid h-7 w-7 place-items-center rounded-full text-xs font-bold transition",
                      i < step
                        ? "bg-brand-500 text-white"
                        : i === step
                          ? "bg-ink-900 text-white"
                          : "bg-ink-200 text-ink-500"
                    )}
                  >
                    {i < step ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
                  </span>
                  <span className={cn("hidden text-sm font-bold sm:inline", i === step ? "text-ink-900" : "text-ink-400")}>
                    {s}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={cn("h-0.5 flex-1 rounded-full", i < step ? "bg-brand-500" : "bg-ink-200")} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Body: form + live preview */}
        <div className="mt-8 grid flex-1 grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
          <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.2 }}
              >
                {step === 0 && (
                  <div className="space-y-5">
                    <div>
                      <h1 className="font-display text-2xl font-black tracking-tight text-ink-900">
                        Let's build your store
                      </h1>
                      <p className="mt-1 text-sm text-ink-500">Takes about a minute. No email needed.</p>
                    </div>
                    <div>
                      <Label>Store name</Label>
                      <Input
                        autoFocus
                        placeholder="e.g. Sugar Cloud Bakery"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && next()}
                      />
                      {name.trim() && (
                        <p className="mt-1.5 text-xs text-ink-500">
                          Your link: <span className="font-mono font-bold text-brand-600">ohp.co/{slug}</span>
                        </p>
                      )}
                    </div>
                    <div>
                      <Label>What do you sell?</Label>
                      <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map((c) => (
                          <button
                            key={c}
                            onClick={() => setCategory(c)}
                            className={cn(
                              "rounded-full border-2 px-3.5 py-2 text-sm font-semibold transition",
                              category === c
                                ? "border-ink-900 bg-ink-900 text-white"
                                : "border-ink-200 text-ink-700 hover:border-ink-300"
                            )}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label>
                        WhatsApp number <span className="text-brand-600">*</span>
                      </Label>
                      <Input
                        type="tel"
                        inputMode="tel"
                        placeholder="+1 555 123 4567"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                      />
                      <p className="mt-1.5 text-xs text-ink-500">
                        Orders are sent to this number on WhatsApp. Include the country code.
                      </p>
                    </div>
                    <div>
                      <Label>Short bio (optional)</Label>
                      <Textarea
                        rows={2}
                        placeholder="Tiny-batch pastries, dropped daily."
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h1 className="font-display text-2xl font-black tracking-tight text-ink-900">
                        Make it yours
                      </h1>
                      <p className="mt-1 text-sm text-ink-500">Pick a color and an icon. Change it anytime.</p>
                    </div>
                    <div>
                      <Label>Theme</Label>
                      <div className="flex flex-wrap gap-3">
                        {GRADIENTS.map((g) => (
                          <button
                            key={g.id}
                            onClick={() => setGrad(g)}
                            className={cn(
                              "h-12 w-12 rounded-2xl bg-gradient-to-br shadow-soft transition",
                              g.cls,
                              grad.id === g.id ? "ring-2 ring-ink-900 ring-offset-2 scale-110" : "hover:scale-105"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label>Logo icon</Label>
                      <div className="flex flex-wrap gap-2">
                        {STORE_EMOJIS.map((e) => (
                          <button
                            key={e}
                            onClick={() => setEmoji(e)}
                            className={cn(
                              "grid h-11 w-11 place-items-center rounded-xl border-2 text-xl transition",
                              emoji === e ? "border-ink-900 bg-ink-50 scale-110" : "border-ink-200 hover:border-ink-300"
                            )}
                          >
                            {e}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <h1 className="font-display text-2xl font-black tracking-tight text-ink-900">
                        Add your first product
                      </h1>
                      <p className="mt-1 text-sm text-ink-500">Every store needs one to start selling.</p>
                    </div>
                    <div>
                      <Label>Product name</Label>
                      <Input
                        autoFocus
                        placeholder="e.g. Matcha Cloud Latte"
                        value={pName}
                        onChange={(e) => setPName(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Price</Label>
                      <Input
                        inputMode="decimal"
                        placeholder="0.00"
                        leftAdornment={<span className="font-semibold">$</span>}
                        value={pPrice}
                        onChange={(e) => setPPrice(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Pick a look</Label>
                      <div className="flex flex-wrap gap-2">
                        {PRODUCT_EMOJIS.map((e) => (
                          <button
                            key={e}
                            onClick={() => setPEmoji(e)}
                            className={cn(
                              "grid h-11 w-11 place-items-center rounded-xl border-2 text-xl transition",
                              pEmoji === e ? "border-ink-900 bg-ink-50 scale-110" : "border-ink-200 hover:border-ink-300"
                            )}
                          >
                            {e}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h1 className="font-display text-2xl font-black tracking-tight text-ink-900">
                        Ready to go live?
                      </h1>
                      <p className="mt-1 text-sm text-ink-500">Review and create your store.</p>
                    </div>
                    <div className="space-y-2.5">
                      <ReviewRow k="Store" v={name.trim()} onEdit={() => setStep(0)} />
                      <ReviewRow k="Link" v={`ohp.co/${slug}`} onEdit={() => setStep(0)} mono />
                      <ReviewRow k="WhatsApp" v={`+${waDigits}`} onEdit={() => setStep(0)} mono />
                      <ReviewRow k="Category" v={category} onEdit={() => setStep(0)} />
                      <ReviewRow
                        k="First product"
                        v={hasProduct ? `${pEmoji} ${pName.trim()} · $${pPrice}` : "Skipped — add later"}
                        onEdit={() => setStep(2)}
                      />
                    </div>
                    <div className="rounded-2xl bg-brand-50 p-4 text-sm text-brand-800">
                      <p className="font-bold">Free trial — no email, no card.</p>
                      <p className="mt-0.5 text-brand-700/80">
                        Your store goes live instantly. You can connect a real account later.
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Nav */}
            <div className="mt-8 flex items-center justify-between border-t border-ink-100 pt-5">
              {step > 0 ? (
                <Button variant="ghost" onClick={back} leftIcon={<ArrowLeft className="h-4 w-4" />}>
                  Back
                </Button>
              ) : (
                <Link href="/super-admin">
                  <Button variant="ghost">Cancel</Button>
                </Link>
              )}
              <div className="flex items-center gap-2">
                {step === 2 && (
                  <Button variant="ghost" onClick={skipProduct}>
                    Skip for now
                  </Button>
                )}
                {step < STEPS.length - 1 ? (
                  <Button variant="brand" onClick={next} rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Continue
                  </Button>
                ) : (
                  <Button variant="brand" size="lg" loading={creating} onClick={createStore} rightIcon={<Sparkles className="h-4 w-4" />}>
                    Create my store
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Live preview */}
          <div className="hidden lg:block">
            <div className="sticky top-6">
              <p className="mb-3 text-center text-xs font-bold uppercase tracking-wider text-ink-400">
                Live preview
              </p>
              <PhonePreview
                name={name.trim() || "Your store"}
                slug={slug}
                emoji={emoji}
                grad={grad.cls}
                productName={pName.trim()}
                productPrice={pPrice}
                productEmoji={pEmoji}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function ReviewRow({ k, v, onEdit, mono }: { k: string; v: string; onEdit: () => void; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-ink-100 px-4 py-3">
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">{k}</p>
        <p className={cn("truncate text-sm font-bold text-ink-900", mono && "font-mono")}>{v}</p>
      </div>
      <button onClick={onEdit} className="text-xs font-bold text-brand-600 hover:text-brand-700">
        Edit
      </button>
    </div>
  );
}

function PhonePreview({
  name,
  slug,
  emoji,
  grad,
  productName,
  productPrice,
  productEmoji,
}: {
  name: string;
  slug: string;
  emoji: string;
  grad: string;
  productName: string;
  productPrice: string;
  productEmoji: string;
}) {
  return (
    <div className="mx-auto h-[460px] w-[230px] rounded-[2.25rem] border-[9px] border-ink-900 bg-ink-900 shadow-2xl">
      <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-ink-50">
        <div className={cn("relative h-20 bg-gradient-to-br px-4 pt-6", grad)}>
          <p className="text-[9px] font-bold uppercase tracking-wider text-white/70">@{slug}</p>
          <p className="truncate text-sm font-extrabold text-white">{name}</p>
        </div>
        <div className={cn("absolute left-4 top-[3.75rem] grid h-11 w-11 place-items-center rounded-2xl border-4 border-white bg-gradient-to-br text-lg shadow", grad)}>
          {emoji}
        </div>
        <div className="px-3 pt-8">
          <p className="mb-2 text-xs font-bold text-ink-900">Featured</p>
          <div className="rounded-2xl bg-white p-2.5 shadow-soft">
            <div className={cn("grid h-24 place-items-center rounded-xl bg-gradient-to-br text-4xl", grad)}>
              {productEmoji}
            </div>
            <p className="mt-2 line-clamp-1 text-xs font-bold text-ink-900">
              {productName || "Your product"}
            </p>
            <div className="mt-0.5 flex items-center justify-between">
              <span className="text-xs font-extrabold text-brand-600">
                ${productPrice || "0.00"}
              </span>
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-500 text-xs font-bold text-white">
                +
              </span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-ink-900 px-3 py-2 text-center">
          <span className="text-[11px] font-bold text-white">Checkout →</span>
        </div>
      </div>
    </div>
  );
}

function Success({
  name,
  slug,
  emoji,
  grad,
  productName,
  productPrice,
  productEmoji,
  onDashboard,
}: {
  name: string;
  slug: string;
  emoji: string;
  grad: string;
  productName: string;
  productPrice: number;
  productEmoji: string;
  onDashboard: () => void;
}) {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-ink-50 px-4 py-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-200/50 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", damping: 18 }}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card"
      >
        <div className="relative bg-gradient-to-br from-brand-500 to-brand-700 p-8 text-center text-white">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", damping: 12 }}
            className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white/20 backdrop-blur"
          >
            <Check className="h-8 w-8" strokeWidth={3} />
          </motion.div>
          <h1 className="mt-4 font-display text-2xl font-black">Your store is live! 🎉</h1>
          <p className="mt-1 text-sm text-white/85">The whole process works end to end.</p>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 rounded-2xl border border-ink-100 p-3">
            <div className={cn("grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-2xl", grad)}>
              {emoji}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-ink-900">{name}</p>
              <p className="truncate font-mono text-xs text-brand-600">ohp.co/{slug}</p>
            </div>
            <span className="rounded-full bg-mint-100 px-2 py-0.5 text-[10px] font-bold text-mint-700">Live</span>
          </div>

          <div className="mt-3 rounded-2xl bg-ink-50 p-3 text-sm">
            {productName ? (
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-ink-700">
                  <span className="text-lg">{productEmoji}</span>
                  {productName}
                </span>
                <span className="font-bold text-ink-900">${productPrice.toFixed(2)}</span>
              </div>
            ) : (
              <p className="text-center text-ink-500">
                No products yet — add your first from the dashboard.
              </p>
            )}
          </div>

          <div className="mt-5 space-y-2">
            <Link href="/store-preview" className="block">
              <Button variant="brand" size="lg" className="w-full" leftIcon={<ExternalLink className="h-4 w-4" />}>
                Open my store
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="w-full" onClick={onDashboard} leftIcon={<LayoutDashboard className="h-4 w-4" />}>
              Go to dashboard
            </Button>
          </div>
          <p className="mt-4 text-center text-xs text-ink-400">
            Created without an email · super-admin trial
          </p>
        </div>
      </motion.div>
    </main>
  );
}
