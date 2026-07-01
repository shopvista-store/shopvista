"use client";

import * as React from "react";
import Link from "next/link";
import { Check, ArrowLeft, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn, formatCurrency } from "@/lib/utils";
import { PLANS, type PlanId } from "@/lib/plans";
import { getMyStore, setMyPlan } from "@/lib/my-store";

export default function UpgradePage() {
  const [current, setCurrent] = React.useState<PlanId>("free");
  const [billing, setBilling] = React.useState<"monthly" | "yearly">("monthly");
  const [loading, setLoading] = React.useState<PlanId | null>(null);

  React.useEffect(() => {
    const me = getMyStore();
    if (me?.account?.plan) setCurrent(me.account.plan);
  }, []);

  async function choose(id: PlanId) {
    setLoading(id);
    // Demo upgrade — in production this redirects to Stripe / Whish.
    await new Promise((r) => setTimeout(r, 600));
    setMyPlan(id);
    setCurrent(id);
    setLoading(null);
    toast.success(`You're now on ${PLANS[id].name}`, {
      description:
        id === "free"
          ? "All Pro features have been turned off."
          : "All paid features are now active.",
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Dashboard
        </Link>
        <div className="mt-2 text-center">
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900 sm:text-4xl">
            Pick the plan that fits.
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-ink-500">
            Start free. Upgrade when you outgrow it. Cancel anytime — no fine print.
          </p>
        </div>

        {/* Billing toggle */}
        <div className="mt-5 flex justify-center">
          <div className="inline-flex items-center rounded-full bg-ink-100 p-1 text-xs font-bold">
            <button
              onClick={() => setBilling("monthly")}
              className={cn(
                "rounded-full px-3.5 py-1.5 transition",
                billing === "monthly" ? "bg-white text-ink-900 shadow-soft" : "text-ink-500"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling("yearly")}
              className={cn(
                "rounded-full px-3.5 py-1.5 transition",
                billing === "yearly" ? "bg-white text-ink-900 shadow-soft" : "text-ink-500"
              )}
            >
              Yearly <span className="ml-1 text-brand-600">-20%</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {Object.values(PLANS).map((p) => {
          const isCurrent = current === p.id;
          const isPopular = p.badge === "Most popular";
          const yearly = Math.round(p.monthly * 12 * 0.8);
          const monthlyShown = billing === "yearly" ? Math.round(yearly / 12) : p.monthly;
          return (
            <Card
              key={p.id}
              className={cn(
                "relative flex flex-col p-7",
                isPopular && "ring-2 ring-brand-500 bg-gradient-to-br from-brand-50/60 via-white to-white"
              )}
            >
              {p.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-pop">
                  {p.badge}
                </span>
              )}
              <h3 className="text-xl font-extrabold tracking-tight text-ink-900">{p.name}</h3>
              <p className="mt-1 text-sm text-ink-500">{p.tagline}</p>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-display text-4xl font-black text-ink-900">
                  {p.monthly === 0 ? "Free" : formatCurrency(monthlyShown)}
                </span>
                {p.monthly > 0 && (
                  <span className="text-sm font-semibold text-ink-500">/month</span>
                )}
              </div>
              {billing === "yearly" && p.monthly > 0 && (
                <p className="mt-0.5 text-xs text-mint-700">
                  Billed yearly · {formatCurrency(yearly)}/yr
                </p>
              )}

              <ul className="mt-6 flex-1 space-y-2.5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-[14px] text-ink-700">
                    <span
                      className={cn(
                        "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
                        isPopular ? "bg-brand-500 text-white" : "bg-mint-100 text-mint-700"
                      )}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <Button
                variant={isCurrent ? "outline" : isPopular ? "brand" : "primary"}
                size="lg"
                className="mt-7 w-full"
                disabled={isCurrent}
                loading={loading === p.id}
                onClick={() => choose(p.id)}
                leftIcon={isCurrent ? <Check className="h-3.5 w-3.5" /> : undefined}
              >
                {isCurrent
                  ? "Current plan"
                  : p.monthly === 0
                    ? "Downgrade to Free"
                    : `Upgrade to ${p.name}`}
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Reassurance row */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          ["💚", "Free forever", "Always a generous free tier — no expiration."],
          ["🔁", "Cancel anytime", "One click. Pro-rated refund on yearly."],
          ["✨", "All updates included", "New features hit your plan automatically."],
        ].map(([emoji, title, body]) => (
          <Card key={title}>
            <CardContent className="flex items-start gap-3 p-4">
              <span className="text-2xl">{emoji}</span>
              <div>
                <p className="text-sm font-bold text-ink-900">{title}</p>
                <p className="text-xs text-ink-500">{body}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FAQ snippet */}
      <Card>
        <CardContent className="space-y-3 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-ink-500">
            Common questions
          </h3>
          <Q q="How is billing handled in Lebanon?" a="Via Whish Money — you'll see a payment screen with a QR / link after picking a plan. Card payments via Stripe are available where supported." />
          <Q q="What happens to my data if I downgrade?" a="Nothing is deleted. Features beyond your plan are paused; downgrade or re-upgrade anytime." />
          <Q q="Do I need to enter card details for Free?" a="No. Free is truly free — no card, no expiration." />
        </CardContent>
      </Card>
    </div>
  );
}

function Q({ q, a }: { q: string; a: string }) {
  return (
    <div>
      <p className="text-sm font-bold text-ink-900">{q}</p>
      <p className="mt-0.5 text-sm text-ink-600">{a}</p>
    </div>
  );
}
