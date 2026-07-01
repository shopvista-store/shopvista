import type { PoliciesConfig } from "@/lib/storefront-theme";

export function PoliciesBlock({ config }: { config: PoliciesConfig }) {
  if (!config.enabled || !config.blocks?.length) return null;
  const list = config.blocks.filter((b) => b.title?.trim() || b.body?.trim());
  if (list.length === 0) return null;
  return (
    <section className="container-page mt-12">
      <h2 className="text-center font-display text-2xl font-black tracking-tight text-ink-900 sm:text-3xl">
        Store policies
      </h2>
      <div className="mx-auto mt-6 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
        {list.map((p, i) => (
          <details key={i} className="rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
            <summary className="cursor-pointer text-sm font-bold text-ink-900">
              {p.title || "Policy"}
            </summary>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink-600">{p.body}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
