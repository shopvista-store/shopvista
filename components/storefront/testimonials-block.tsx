import { Star } from "lucide-react";
import type { TestimonialsConfig } from "@/lib/storefront-theme";

export function TestimonialsBlock({ config }: { config: TestimonialsConfig }) {
  if (!config.enabled || !config.items?.length) return null;
  const list = config.items.filter((t) => t.text?.trim());
  if (list.length === 0) return null;
  return (
    <section className="container-page mt-12">
      <h2 className="text-center font-display text-2xl font-black tracking-tight text-ink-900 sm:text-3xl">
        {config.title || "Loved by customers"}
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t, i) => (
          <figure key={i} className="rounded-3xl border border-ink-100 bg-white p-5 shadow-soft">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star
                  key={j}
                  className={`h-4 w-4 ${
                    j < (t.rating ?? 5)
                      ? "fill-butter-400 text-butter-400"
                      : "fill-ink-100 text-ink-100"
                  }`}
                />
              ))}
            </div>
            <blockquote className="mt-3 text-sm leading-relaxed text-ink-700">
              &ldquo;{t.text}&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-xs">
              <p className="font-bold text-ink-900">{t.name}</p>
              {t.role && <p className="text-ink-500">{t.role}</p>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
