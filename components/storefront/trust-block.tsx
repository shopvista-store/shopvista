import type { TrustConfig } from "@/lib/storefront-theme";

export function TrustBlock({ config }: { config: TrustConfig }) {
  if (!config.enabled) return null;
  const items = (config.items ?? []).filter((i) => i.label?.trim() || i.emoji?.trim());
  if (items.length === 0) return null;
  return (
    <section className="container-page mt-12">
      {config.title && (
        <h2 className="text-center font-display text-2xl font-black tracking-tight text-ink-900 sm:text-3xl">
          {config.title}
        </h2>
      )}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((it, i) => (
          <div key={i} className="flex items-center gap-2 rounded-2xl border border-ink-100 bg-white p-3 shadow-soft">
            <span className="text-2xl">{it.emoji || "✅"}</span>
            <p className="text-xs font-bold text-ink-900">{it.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
