"use client";

import Link from "next/link";
import { Bell, Search, Plus, ExternalLink, ChevronDown, Menu, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Dropdown, DropdownItem, DropdownSeparator } from "@/components/ui/dropdown";
import { useI18n } from "@/lib/i18n";

export function Topbar({
  onOpenNav,
  storeName,
  storeSlug,
}: {
  onOpenNav?: () => void;
  storeName?: string | null;
  storeSlug?: string | null;
}) {
  const { t, locale, setLocale } = useI18n();
  const displayName = storeName ?? "My store";
  const viewHref = storeSlug ? `/${storeSlug}` : "/dashboard";
  return (
    <header className="sticky top-0 z-20 border-b border-ink-100 bg-white/80 px-3 backdrop-blur-xl sm:px-6 lg:px-10">
      <div className="flex h-16 items-center gap-2 sm:gap-3">
        {/* Mobile hamburger — opens the sidebar drawer */}
        <button
          onClick={onOpenNav}
          aria-label="Open menu"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-ink-700 hover:bg-ink-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden flex-1 items-center gap-2 rounded-2xl border border-ink-200 bg-ink-50/60 px-3 py-2 sm:flex sm:max-w-md">
          <Search className="h-4 w-4 text-ink-400" />
          <input
            placeholder={`${t("common.search")}…`}
            className="flex-1 bg-transparent text-sm placeholder:text-ink-400 focus:outline-none"
          />
          <kbd className="hidden rounded-md bg-white px-1.5 py-0.5 text-[10px] font-bold text-ink-500 shadow-sm sm:inline-block">
            ⌘K
          </kbd>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2 sm:flex-initial">
          <Link href={viewHref} target="_blank" className="hidden sm:block">
            <Button variant="outline" size="sm" leftIcon={<ExternalLink className="h-3.5 w-3.5" />}>
              {t("common.viewStore")}
            </Button>
          </Link>
          <Link href="/dashboard/products/new">
            <Button variant="brand" size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />}>
              <span className="hidden sm:inline">{t("common.addProduct")}</span>
              <span className="sm:hidden">{t("common.add")}</span>
            </Button>
          </Link>
          <button
            onClick={() => setLocale(locale === "en" ? "ar" : "en")}
            aria-label="Toggle language"
            className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-bold text-ink-700 hover:bg-ink-100 hover:text-ink-900"
          >
            <Languages className="h-3.5 w-3.5" />
            {locale === "en" ? "EN" : "ع"}
          </button>
          <button className="relative grid h-10 w-10 place-items-center rounded-full text-ink-600 hover:bg-ink-100 hover:text-ink-900">
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-500" />
          </button>
          <Dropdown
            trigger={
              <button className="flex items-center gap-1.5 rounded-full p-1 transition hover:bg-ink-100">
                <Avatar name={displayName} size="sm" />
                <ChevronDown className="hidden h-3.5 w-3.5 text-ink-500 sm:block" />
              </button>
            }
          >
            <DropdownItem>Profile</DropdownItem>
            <DropdownItem>Switch store</DropdownItem>
            <DropdownItem>Help center</DropdownItem>
            <DropdownSeparator />
            <form action="/auth/signout" method="post">
              <DropdownItem destructive type="submit">{t("common.signOut")}</DropdownItem>
            </form>
          </Dropdown>
        </div>
      </div>
    </header>
  );
}
