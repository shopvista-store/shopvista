import Link from "next/link";

const cols = [
  { title: "Product", links: ["Features", "Pricing", "Examples", "What's new"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Contact"] },
  { title: "Resources", links: ["Help center", "Guides", "Status", "API"] },
];

export function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-white">
      <div className="container-page py-14 sm:py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-5">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-xl bg-brand-500 shadow-pop">
                <span className="text-base font-black text-white">o</span>
              </div>
              <span className="text-lg font-extrabold tracking-tight text-ink-900">ohp</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">
              The easiest way to sell online. Built for small businesses everywhere.
            </p>
            <div className="mt-5 flex gap-2">
              {["IG", "TT", "X", "in"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full bg-ink-100 text-xs font-bold text-ink-600 transition hover:bg-brand-500 hover:text-white"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-400">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm font-medium text-ink-600 transition hover:text-ink-900">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ink-100 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-500">© {new Date().getFullYear()} ohp · Made with care for sellers</p>
          <div className="flex items-center gap-1.5 text-xs font-medium text-ink-500">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-500" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
