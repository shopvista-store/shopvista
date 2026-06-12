"use client";

const items = [
  "Same-day setup",
  "0% monthly fees",
  "WhatsApp orders",
  "Instagram checkout",
  "TikTok shop",
  "Telegram bots",
  "Custom domain",
  "Stripe + PayPal",
  "12,400+ sellers",
  "99.98% uptime",
];

/** Narrow scrolling strip used between major sections to fill space. */
export function Marquee() {
  return (
    <section className="border-y border-ink-100 bg-ink-950 py-3 text-white">
      <div className="relative mask-fade-r flex overflow-hidden">
        <div className="flex shrink-0 animate-[marquee_38s_linear_infinite] items-center gap-10 pr-10">
          {items.concat(items).map((t, i) => (
            <span key={i} className="flex items-center gap-3 whitespace-nowrap">
              <Diamond />
              <span className="text-sm font-bold tracking-tight">{t}</span>
            </span>
          ))}
        </div>
      </div>
      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}

function Diamond() {
  return (
    <svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor" className="text-white/40">
      <rect x="0" y="3" width="3" height="3" transform="rotate(-45 1.5 4.5)" />
    </svg>
  );
}
