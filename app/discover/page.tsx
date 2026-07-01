import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Discover stores · ohp",
  description: "Browse small businesses selling on ohp.",
};

export default function DiscoverPage() {
  return (
    <main className="min-h-screen bg-white">
      <header className="relative overflow-hidden border-b border-ink-100 bg-gradient-to-b from-brand-50 to-white">
        <div className="container-page py-16 text-center sm:py-24">
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Discover
          </span>
          <h1 className="mt-4 font-display text-4xl font-black tracking-tight text-ink-900 sm:text-6xl">
            Stores made with ohp.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-ink-600 sm:text-lg">
            Small businesses selling anything, from one link.
          </p>
          <Link href="/onboarding" className="mt-7 inline-block">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-pop transition hover:scale-[1.02]">
              Add your store
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </header>

      <section className="container-page py-16">
        <div className="mx-auto max-w-2xl rounded-3xl border border-ink-100 bg-white p-10 text-center shadow-soft">
          <p className="text-base font-semibold text-ink-700">
            New stores show up here once sellers publish them.
          </p>
          <p className="mt-2 text-sm text-ink-500">
            Want to be one of them?
          </p>
          <Link href="/onboarding" className="mt-6 inline-block">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-bold text-white shadow-pop transition hover:scale-[1.02]">
              Start your store
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      <footer className="border-t border-ink-100 py-10 text-center text-xs text-ink-500">
        <Link href="/" className="font-semibold hover:text-ink-900">
          ohp.app
        </Link>{" "}
        · Made for small businesses everywhere.
      </footer>
    </main>
  );
}
