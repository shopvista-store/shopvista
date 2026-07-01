import type { AnnouncementConfig } from "@/lib/storefront-theme";

export function AnnouncementBar({ config }: { config: AnnouncementConfig }) {
  if (!config.enabled || !config.text?.trim()) return null;
  const body = (
    <div
      className="px-4 py-2 text-center text-sm font-semibold"
      style={{
        backgroundColor: config.bgColor || "#101828",
        color: config.fgColor || "#ffffff",
      }}
    >
      {config.text}
    </div>
  );
  if (config.link) {
    return (
      <a href={config.link} target="_blank" rel="noopener noreferrer" className="block hover:brightness-110">
        {body}
      </a>
    );
  }
  return body;
}
