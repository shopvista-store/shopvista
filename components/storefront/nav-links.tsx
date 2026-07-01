import type { NavConfig } from "@/lib/storefront-theme";

export function NavLinks({ config }: { config: NavConfig }) {
  if (!config.enabled) return null;
  const links = (config.links ?? []).filter((l) => l.label?.trim() && l.href?.trim());
  if (links.length === 0) return null;
  return (
    <nav className="container-page mt-3 flex flex-wrap gap-2 border-b border-ink-100 pb-3">
      {links.map((l, i) => (
        <a
          key={i}
          href={l.href}
          target={l.href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="rounded-full bg-ink-100 px-3 py-1.5 text-xs font-bold text-ink-700 transition hover:bg-ink-900 hover:text-white"
        >
          {l.label}
        </a>
      ))}
    </nav>
  );
}
