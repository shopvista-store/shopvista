import {
  ShoppingBag,
  Star,
  CalendarDays,
  CreditCard,
  Heart,
  Gift,
  Tag,
  Store,
  Coffee,
  Sparkles,
} from "lucide-react";

/**
 * Decorative full-page backdrop for the marketing site.
 * Soft pastel color "clouds" + a scattering of large, faint commerce icons —
 * clearly visible, on-theme, and friendly (Take-App style), while staying
 * behind content so text stays readable.
 *
 * Lives at -z-10 inside the relative <main>. Transparent sections reveal it;
 * the solid white / tinted sections break it up for rhythm.
 */
const icons = [
  { I: ShoppingBag, top: "4%", left: "6%", size: 130, rot: -14, op: 0.07 },
  { I: Star, top: "9%", left: "86%", size: 92, rot: 10, op: 0.08 },
  { I: CreditCard, top: "20%", left: "44%", size: 104, rot: -6, op: 0.05 },
  { I: CalendarDays, top: "30%", left: "10%", size: 116, rot: 8, op: 0.06 },
  { I: Heart, top: "37%", left: "80%", size: 96, rot: -10, op: 0.07 },
  { I: Gift, top: "48%", left: "30%", size: 110, rot: 6, op: 0.05 },
  { I: Coffee, top: "57%", left: "88%", size: 100, rot: -8, op: 0.06 },
  { I: Tag, top: "66%", left: "8%", size: 108, rot: 12, op: 0.07 },
  { I: Store, top: "76%", left: "60%", size: 124, rot: -6, op: 0.05 },
  { I: Sparkles, top: "86%", left: "20%", size: 88, rot: 10, op: 0.07 },
  { I: ShoppingBag, top: "92%", left: "82%", size: 100, rot: -12, op: 0.06 },
];

export function BgPattern() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Soft pastel color clouds — the main "fill" */}
      <div className="absolute -left-24 -top-20 h-[28rem] w-[28rem] rounded-full bg-brand-200/50 blur-3xl" />
      <div className="absolute right-0 top-[6%] h-96 w-96 rounded-full bg-butter-200/45 blur-3xl" />
      <div className="absolute left-[36%] top-[28%] h-[26rem] w-[26rem] rounded-full bg-sky-200/40 blur-3xl" />
      <div className="absolute right-[4%] top-[50%] h-[26rem] w-[26rem] rounded-full bg-brand-200/45 blur-3xl" />
      <div className="absolute -left-16 top-[70%] h-96 w-96 rounded-full bg-rose-200/35 blur-3xl" />
      <div className="absolute bottom-[4%] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-butter-200/40 blur-3xl" />

      {/* Faint dotted texture */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(16,24,40,0.05)_1px,transparent_1px)] bg-[size:28px_28px]" />

      {/* Scattered large commerce icons */}
      {icons.map(({ I, top, left, size, rot, op }, i) => (
        <div
          key={i}
          className="absolute text-brand-600"
          style={{
            top,
            left,
            opacity: op,
            transform: `translate(-50%, -50%) rotate(${rot}deg)`,
          }}
        >
          <I style={{ width: size, height: size }} strokeWidth={1.4} />
        </div>
      ))}

      {/* Soft white veil so nothing competes with text */}
      <div className="absolute inset-0 bg-white/20" />
    </div>
  );
}
