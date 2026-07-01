import type { GalleryConfig } from "@/lib/storefront-theme";

export function GalleryBlock({ config }: { config: GalleryConfig }) {
  if (!config.enabled) return null;
  const images = (config.images ?? []).filter((u) => u?.trim());
  if (images.length === 0) return null;
  return (
    <section className="container-page mt-12">
      {config.title && (
        <h2 className="text-center font-display text-2xl font-black tracking-tight text-ink-900 sm:text-3xl">
          {config.title}
        </h2>
      )}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((src, i) => (
          <div key={i} className="aspect-square overflow-hidden rounded-2xl border border-ink-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
          </div>
        ))}
      </div>
    </section>
  );
}
