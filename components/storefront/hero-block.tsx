import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HeroConfig } from "@/lib/storefront-theme";

export function HeroBlock({ config }: { config: HeroConfig }) {
  if (!config.enabled || (!config.title && !config.subtitle)) return null;
  const align = config.align === "left" ? "text-left items-start" : "text-center items-center";
  return (
    <section className="container-page mt-8">
      <div className={`flex flex-col gap-3 ${align}`}>
        {config.title && (
          <h2 className="font-display text-3xl font-black tracking-tight text-ink-900 sm:text-4xl">
            {config.title}
          </h2>
        )}
        {config.subtitle && (
          <p className="max-w-2xl text-[15px] leading-relaxed text-ink-600 sm:text-base">
            {config.subtitle}
          </p>
        )}
        {config.ctaText && config.ctaLink && (
          <Link
            href={config.ctaLink}
            className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-5 py-2.5 text-sm font-bold text-white transition hover:scale-[1.02]"
          >
            {config.ctaText}
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </section>
  );
}
