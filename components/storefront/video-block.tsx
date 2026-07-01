import type { VideoConfig } from "@/lib/storefront-theme";

function toEmbedUrl(raw: string): { kind: "iframe" | "file"; src: string } | null {
  const url = raw.trim();
  if (!url) return null;
  // YouTube variants
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/);
  if (yt) return { kind: "iframe", src: `https://www.youtube.com/embed/${yt[1]}` };
  // Vimeo
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return { kind: "iframe", src: `https://player.vimeo.com/video/${vm[1]}` };
  // Raw mp4/webm
  if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return { kind: "file", src: url };
  return null;
}

export function VideoBlock({ config }: { config: VideoConfig }) {
  if (!config.enabled || !config.url?.trim()) return null;
  const embed = toEmbedUrl(config.url);
  if (!embed) return null;
  return (
    <section className="container-page mt-12">
      {config.title && (
        <h2 className="text-center font-display text-2xl font-black tracking-tight text-ink-900 sm:text-3xl">
          {config.title}
        </h2>
      )}
      <div className="mx-auto mt-6 max-w-3xl overflow-hidden rounded-3xl border border-ink-100 bg-ink-950">
        <div className="aspect-video w-full">
          {embed.kind === "iframe" ? (
            <iframe
              src={embed.src}
              title={config.title || "Video"}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video src={embed.src} className="h-full w-full" controls playsInline />
          )}
        </div>
      </div>
      {config.caption && (
        <p className="mt-3 text-center text-sm text-ink-500">{config.caption}</p>
      )}
    </section>
  );
}
