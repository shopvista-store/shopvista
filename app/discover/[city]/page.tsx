import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";

const CITIES: Record<string, { name: string; emoji: string; intro: string }> = {
  beirut:  { name: "Beirut",  emoji: "🇱🇧", intro: "From Achrafieh bakeries to Hamra salons — Beirut's best, online." },
  tripoli: { name: "Tripoli", emoji: "🏛️", intro: "Tripoli's craftsmen, juice shops, and creators — one link away." },
  jounieh: { name: "Jounieh", emoji: "🌊", intro: "Stores along the coast — order, pick up, or get delivered." },
  saida:   { name: "Saida",   emoji: "🏖️", intro: "Saida sellers building real businesses, one order at a time." },
  byblos:  { name: "Byblos",  emoji: "⛵", intro: "Old town. New ways to shop." },
  zahle:   { name: "Zahlé",   emoji: "🍇", intro: "Bekaa's finest — wine, food, and handmade goods." },
};

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = CITIES[city];
  if (!c) return {};
  return {
    title: `${c.name} stores · ohp`,
    description: c.intro,
  };
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = CITIES[city];
  if (!c) notFound();

  return (
    <main className="min-h-screen bg-white">
      <header className="border-b border-ink-100 bg-gradient-to-b from-brand-50 to-white">
        <div className="container-page py-12">
          <Link
            href="/discover"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All cities
          </Link>
          <div className="mt-4 flex items-end gap-4">
            <span className="text-5xl">{c.emoji}</span>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink-500 ring-1 ring-ink-100">
                <MapPin className="h-3 w-3" /> Lebanon
              </span>
              <h1 className="mt-1 font-display text-4xl font-black tracking-tight text-ink-900 sm:text-5xl">
                {c.name}
              </h1>
              <p className="mt-2 max-w-xl text-base text-ink-600">{c.intro}</p>
            </div>
          </div>
        </div>
      </header>

      <section className="container-page py-12">
        <div className="mx-auto max-w-2xl rounded-3xl border border-ink-100 bg-white p-10 text-center shadow-soft">
          <p className="text-base font-semibold text-ink-700">
            No stores listed in {c.name} yet.
          </p>
          <p className="mt-2 text-sm text-ink-500">
            Be the first to add yours.
          </p>
        </div>

        <div className="mt-12 rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 p-8 text-center text-white">
          <h2 className="font-display text-2xl font-black tracking-tight sm:text-3xl">
            Want your store on this page?
          </h2>
          <p className="mt-2 text-sm text-white/85">
            Free. 60 seconds. No code.
          </p>
          <Link
            href="/onboarding"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-700 transition hover:scale-[1.02]"
          >
            Add my store <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
