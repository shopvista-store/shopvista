import type { InstagramFeedConfig } from "@/lib/storefront-theme";

export function InstagramBlock({ config }: { config: InstagramFeedConfig }) {
  if (!config.enabled || !config.embedUrl?.trim()) return null;
  return (
    <section className="container-page mt-12">
      {config.title && (
        <h2 className="text-center font-display text-2xl font-black tracking-tight text-ink-900 sm:text-3xl">
          {config.title}
        </h2>
      )}
      <div className="mx-auto mt-6 max-w-4xl overflow-hidden rounded-3xl border border-ink-100">
        <iframe
          src={config.embedUrl}
          title={config.title || "Instagram feed"}
          className="h-[420px] w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
