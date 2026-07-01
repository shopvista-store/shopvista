"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, Languages } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

const links = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#stores", label: "Examples" },
  { href: "#pricing", label: "Pricing" },
];

export function MarketingNav() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <motion.div
        initial={false}
        animate={{
          backgroundColor: scrolled ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.6)",
          boxShadow: scrolled
            ? "0 1px 2px 0 rgba(16,24,40,0.05), 0 12px 32px -16px rgba(16,24,40,0.12)"
            : "0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.25 }}
        className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-ink-100 px-4 py-2.5 backdrop-blur-xl sm:px-5"
      >
        <Link href="/" className="flex items-center gap-2">
          <Logo />
          <span className="text-lg font-extrabold tracking-tight text-ink-900">ohp</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-1.5 text-sm font-semibold text-ink-600 transition hover:bg-ink-100 hover:text-ink-900"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageToggle />
          <Link href="/login">
            <Button variant="ghost" size="sm">Log in</Button>
          </Link>
          <Link href="/login?signup=1">
            <Button variant="brand" size="sm">Start free</Button>
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 place-items-center rounded-lg text-ink-700 hover:bg-ink-100 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-ink-100 bg-white p-3 shadow-card md:hidden"
        >
          <div className="flex flex-col">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-ink-100"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Link href="/login" className="w-full">
              <Button variant="outline" size="md" className="w-full">Log in</Button>
            </Link>
            <Link href="/login?signup=1" className="w-full">
              <Button variant="brand" size="md" className="w-full">Start free</Button>
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}

function Logo() {
  return (
    <div className="grid h-8 w-8 place-items-center rounded-xl bg-brand-500 shadow-pop">
      <span className="text-base font-black text-white">o</span>
    </div>
  );
}

/** Compact EN ⇄ AR switch. Persists + flips <html> dir automatically. */
function LanguageToggle() {
  const { locale, setLocale } = useI18n();
  return (
    <button
      onClick={() => setLocale(locale === "en" ? "ar" : "en")}
      aria-label="Toggle language"
      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-ink-200 bg-white px-2.5 text-xs font-bold text-ink-700 transition hover:border-ink-300 hover:text-ink-900"
    >
      <Languages className="h-3.5 w-3.5" />
      {locale === "en" ? "EN" : "ع"}
    </button>
  );
}
