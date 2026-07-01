import type { FaqConfig } from "@/lib/storefront-theme";

export function FaqBlock({ config }: { config: FaqConfig }) {
  if (!config.enabled || !config.items?.length) return null;
  const list = config.items.filter((i) => i.q?.trim() || i.a?.trim());
  if (list.length === 0) return null;
  return (
    <section className="container-page mt-12">
      <h2 className="text-center font-display text-2xl font-black tracking-tight text-ink-900 sm:text-3xl">
        {config.title || "Frequently asked"}
      </h2>
      <div className="mx-auto mt-6 max-w-2xl space-y-3">
        {list.map((it, i) => (
          <details key={i} className="group rounded-2xl border border-ink-100 bg-white p-4 shadow-soft open:shadow-card">
            <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-bold text-ink-900">
              {it.q || "Untitled question"}
              <span className="grid h-6 w-6 place-items-center rounded-full bg-ink-100 text-ink-700 transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink-600">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
