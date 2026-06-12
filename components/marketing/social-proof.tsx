"use client";

const logos = ["Atelier", "Mercato", "Bloom", "Lumen", "Vale", "Halcyon"];

const stats = [
  { value: "12,400+", label: "Active stores" },
  { value: "1.8M", label: "Orders taken" },
  { value: "$92M", label: "Processed" },
  { value: "4.9★", label: "Seller rating" },
];

export function SocialProof() {
  return (
    <section className="border-y border-ink-100 bg-white">
      <div className="container-page py-10">
        <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-ink-400">
          Trusted by thousands of small businesses
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
          {logos.map((l) => (
            <span key={l} className="font-display text-lg font-extrabold tracking-tight text-ink-700 sm:text-xl">
              {l}
            </span>
          ))}
        </div>

        <div className="mt-9 grid grid-cols-2 gap-y-6 border-t border-ink-100 pt-8 sm:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-4 text-center ${i > 0 ? "sm:border-l sm:border-ink-100" : ""}`}>
              <p className="font-display text-2xl font-black tracking-tight text-ink-900 sm:text-3xl">
                {s.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-ink-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
