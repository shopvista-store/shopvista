/**
 * Plan tiers + feature gating.
 * Single source of truth — read by dashboard, admin, pricing page, and storefront.
 */

export type PlanId = "free" | "studio" | "scale";

export interface PlanFeatures {
  /** Hide the "Made with ohp" footer link on the storefront. */
  removeBranding: boolean;
  /** Connect a custom domain (e.g. shop.mybrand.com). */
  customDomain: boolean;
  /** Access /dashboard/analytics with charts + cohorts. */
  advancedAnalytics: boolean;
  /** Number of staff seats allowed on a single store. */
  staffSeats: number;
  /** Allow multiple stores under one owner. */
  multiStore: boolean;
  /** Abandoned-cart recovery notifications. */
  abandonedCart: boolean;
  /** Maximum number of products on the storefront. */
  productLimit: number;
  /** Priority support SLA in hours. */
  supportHours: number;
}

export interface Plan {
  id: PlanId;
  name: string;
  monthly: number;          // USD
  tagline: string;
  badge?: string;
  features: PlanFeatures;
  /** Short feature bullets for the pricing page (display order). */
  highlights: string[];
}

export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: "free",
    name: "Free",
    monthly: 0,
    tagline: "Everything you need to start selling today.",
    features: {
      removeBranding: false,
      customDomain: false,
      advancedAnalytics: false,
      staffSeats: 1,
      multiStore: false,
      abandonedCart: false,
      productLimit: 50,
      supportHours: 48,
    },
    highlights: [
      "Unlimited orders",
      "WhatsApp, Instagram, Facebook, TikTok",
      "ohp.co/your-name link",
      "Theme customization",
      "Up to 50 products",
    ],
  },
  studio: {
    id: "studio",
    name: "Studio",
    monthly: 12,
    tagline: "For sellers ready to take it seriously.",
    badge: "Most popular",
    features: {
      removeBranding: true,
      customDomain: true,
      advancedAnalytics: true,
      staffSeats: 10,
      multiStore: false,
      abandonedCart: true,
      productLimit: 500,
      supportHours: 12,
    },
    highlights: [
      "Everything in Free",
      "Custom domain",
      "Remove ohp branding",
      "Advanced analytics",
      "Abandoned-cart recovery",
      "Up to 500 products",
      "Priority support",
    ],
  },
  scale: {
    id: "scale",
    name: "Scale",
    monthly: 49,
    tagline: "For brands moving real volume.",
    features: {
      removeBranding: true,
      customDomain: true,
      advancedAnalytics: true,
      staffSeats: 999,
      multiStore: true,
      abandonedCart: true,
      productLimit: 999_999,
      supportHours: 2,
    },
    highlights: [
      "Everything in Studio",
      "Multi-store",
      "Unlimited products",
      "Unlimited staff seats",
      "Dedicated account manager",
      "2h support SLA",
    ],
  },
};

/** Quick lookup helper used by gated components. */
export function planAllows(plan: PlanId, feature: keyof PlanFeatures): boolean | number {
  return PLANS[plan].features[feature];
}
