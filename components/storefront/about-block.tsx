import type { AboutConfig } from "@/lib/storefront-theme";

export function AboutBlock({ config, body }: { config: AboutConfig; body?: string }) {
  if (!config.enabled || !body?.trim()) return null;
  return (
    <section className="container-page mt-12">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-2xl font-black tracking-tight text-ink-900 sm:text-3xl">
          {config.title || "About"}
        </h2>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink-600">
          {body.split(/\n+/).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
