import type { PromoConfig } from "@/lib/storefront-theme";

export function PromoBanner({ config, currency }: { config: PromoConfig; currency: string }) {
  if (!config.freeShippingEnabled && !config.estimatedDeliveryText) return null;
  const text =
    config.freeShippingEnabled
      ? config.freeShippingText ||
        `Free shipping on orders over ${new Intl.NumberFormat("en-US", { style: "currency", currency: currency || "USD" }).format(config.freeShippingThreshold)}`
      : config.estimatedDeliveryText;
  if (!text) return null;
  return (
    <div className="container-page mt-4">
      <div className="flex items-center justify-center gap-2 rounded-2xl border border-mint-200 bg-mint-50 px-3 py-2 text-xs font-bold text-mint-800 sm:text-sm">
        <span>🚚</span>
        <span>{text}</span>
      </div>
    </div>
  );
}
