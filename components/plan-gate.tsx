"use client";

import * as React from "react";
import Link from "next/link";
import { Lock, Sparkles } from "lucide-react";
import { getMyStore } from "@/lib/my-store";
import { PLANS, type PlanFeatures, type PlanId } from "@/lib/plans";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Props {
  /** Boolean plan feature flag to check. */
  feature: keyof PlanFeatures;
  /** Minimum plan required (defaults to studio). */
  minPlan?: PlanId;
  /** Optional headline shown on the upgrade card. */
  title?: string;
  /** Optional body copy shown under the headline. */
  description?: string;
  /** Real content to show when access is granted. */
  children: React.ReactNode;
}

/**
 * Renders <children> if the seller's plan unlocks the feature.
 * Otherwise shows a friendly upgrade card that links to /dashboard/upgrade.
 */
export function PlanGate({
  feature,
  minPlan = "studio",
  title,
  description,
  children,
}: Props) {
  const [plan, setPlan] = React.useState<PlanId>("free");
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    const me = getMyStore();
    if (me?.account?.plan) setPlan(me.account.plan);
    setHydrated(true);
  }, []);

  // Until we know the plan, render children to avoid a flash of the upsell.
  if (!hydrated) return <>{children}</>;

  const value = PLANS[plan].features[feature];
  const allowed = typeof value === "boolean" ? value : value > 0;
  if (allowed) return <>{children}</>;

  const required = PLANS[minPlan];
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-butter-50" />
      <div className="relative grid place-items-center px-6 py-12 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink-950 text-butter-400 shadow-pop">
          <Lock className="h-5 w-5" />
        </span>
        <h3 className="mt-4 text-lg font-bold tracking-tight text-ink-900">
          {title ?? "This is a Studio feature"}
        </h3>
        <p className="mt-1.5 max-w-sm text-sm text-ink-600">
          {description ??
            `Upgrade to ${required.name} to unlock this and the rest of the pro toolkit.`}
        </p>
        <Link href="/dashboard/upgrade" className="mt-5">
          <Button variant="brand" leftIcon={<Sparkles className="h-3.5 w-3.5" />}>
            See plans
          </Button>
        </Link>
      </div>
    </Card>
  );
}
