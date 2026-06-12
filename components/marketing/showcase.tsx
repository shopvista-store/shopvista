"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const stores = [
  { name: "Sugar Cloud", handle: "@sugarcloud", cat: "Bakery", emoji: "🧁", grad: "from-rose-300 to-rose-500", items: ["Mochi", "Cookies", "Croissants"] },
  { name: "Lush Plant Co", handle: "@lushplantco", cat: "Plants", emoji: "🌿", grad: "from-brand-300 to-brand-600", items: ["Monstera", "Pothos", "Fiddle leaf"] },
  { name: "Brew Lab", handle: "@brewlab", cat: "Coffee", emoji: "☕", grad: "from-butter-300 to-orange-500", items: ["Yirgacheffe", "Cold brew", "Beans"] },
  { name: "Glow Skin", handle: "@glowskin", cat: "Beauty", emoji: "✨", grad: "from-fuchsia-300 to-pink-500", items: ["Serum", "Cleanser", "Lip oil"] },
  { name: "Threadline", handle: "@threadline", cat: "Fashion", emoji: "👕", grad: "from-sky-300 to-indigo-500", items: ["Tees", "Trousers", "Overshirts"] },
  { name: "Tinytown", handle: "@tinytown", cat: "Toys", emoji: "🧸", grad: "from-amber-300 to-yellow-500", items: ["Train set", "Bunny", "Blocks"] },
];

export function Showcase() {
  return (
    <section id="stores" className="py-16 sm:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Made with ohp
          </span>
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-ink-900 sm:text-5xl">
            Stores people love.
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            Bakeries, salons, studios, brands — every kind of business launches on ohp.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stores.map((s, i) => (
            <motion.a
              key={s.name}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card"
            >
              <div className={`relative h-32 bg-gradient-to-br ${s.grad}`}>
                <span className="absolute left-4 top-4 rounded-full bg-white/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
                  {s.cat}
                </span>
                <div className="absolute -bottom-5 right-5 grid h-12 w-12 place-items-center rounded-2xl border-4 border-white bg-white text-2xl shadow-soft">
                  {s.emoji}
                </div>
              </div>
              <div className="px-5 pb-5 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-ink-900">{s.name}</h3>
                    <p className="text-xs font-medium text-ink-500">{s.handle}</p>
                  </div>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-ink-100 text-ink-600 transition group-hover:bg-brand-500 group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {s.items.map((it) => (
                    <span key={it} className="rounded-full bg-ink-100 px-2.5 py-0.5 text-xs font-semibold text-ink-600">
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
