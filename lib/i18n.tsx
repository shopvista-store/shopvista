"use client";

import * as React from "react";

export type Locale = "en" | "ar";

interface Dict {
  [key: string]: string;
}

const dicts: Record<Locale, Dict> = {
  en: {
    // Marketing nav + hero
    "nav.features": "Features",
    "nav.how": "How it works",
    "nav.examples": "Examples",
    "nav.pricing": "Pricing",
    "nav.login": "Log in",
    "nav.start": "Start free",
    "hero.tag": "Free forever · No code needed",
    "hero.headline.before": "Sell anything,",
    "hero.headline.from": "from",
    "hero.headline.link": "one link",
    "hero.subtitle":
      "Build a beautiful store, take orders and bookings, and get paid — all from a single link you share anywhere.",
    "hero.cta.start": "Start free",
    "hero.cta.examples": "See examples",
    "hero.proof": "Loved by",
    "hero.proof.sellers": "sellers",
    // Common
    "common.dashboard": "Dashboard",
    "common.admin": "Admin",
    "common.signOut": "Sign out",
    "common.language": "Language",
    "common.search": "Search",
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.delete": "Delete",
    "common.edit": "Edit",
    "common.add": "Add",
    "common.viewStore": "View store",
    "common.addProduct": "Add product",
    // Sidebar nav
    "side.group.sell": "Sell",
    "side.group.engage": "Engage",
    "side.group.optimize": "Optimize",
    "side.dashboard": "Dashboard",
    "side.orders": "Orders",
    "side.products": "Products",
    "side.inventory": "Inventory",
    "side.customers": "Customers",
    "side.messages": "Messages",
    "side.channels": "Sales channels",
    "side.refer": "Refer & earn",
    "side.analytics": "Analytics",
    "side.storefront": "Storefront",
    "side.settings": "Settings",
    "side.upgrade": "Upgrade to Pro",
    "side.upgradeSub": "Custom domain · analytics+",
  },
  ar: {
    "nav.features": "المميزات",
    "nav.how": "كيف يعمل",
    "nav.examples": "أمثلة",
    "nav.pricing": "الأسعار",
    "nav.login": "تسجيل الدخول",
    "nav.start": "ابدأ مجاناً",
    "hero.tag": "مجاني للأبد · بدون كود",
    "hero.headline.before": "بِع أي شيء،",
    "hero.headline.from": "من",
    "hero.headline.link": "رابط واحد",
    "hero.subtitle":
      "أنشئ متجراً جميلاً، استقبل الطلبات والحجوزات، وتقاضى المدفوعات — كل ذلك من رابط واحد تشاركه أينما تريد.",
    "hero.cta.start": "ابدأ مجاناً",
    "hero.cta.examples": "شاهد الأمثلة",
    "hero.proof": "محبوب من",
    "hero.proof.sellers": "بائع",
    "common.dashboard": "لوحة التحكم",
    "common.admin": "المسؤول",
    "common.signOut": "تسجيل خروج",
    "common.language": "اللغة",
    "common.search": "بحث",
    "common.save": "حفظ",
    "common.cancel": "إلغاء",
    "common.delete": "حذف",
    "common.edit": "تعديل",
    "common.add": "إضافة",
    "common.viewStore": "عرض المتجر",
    "common.addProduct": "إضافة منتج",
    // Sidebar nav
    "side.group.sell": "البيع",
    "side.group.engage": "التواصل",
    "side.group.optimize": "التحسين",
    "side.dashboard": "لوحة التحكم",
    "side.orders": "الطلبات",
    "side.products": "المنتجات",
    "side.inventory": "المخزون",
    "side.customers": "العملاء",
    "side.messages": "الرسائل",
    "side.channels": "قنوات البيع",
    "side.refer": "ادعُ واربح",
    "side.analytics": "التحليلات",
    "side.storefront": "واجهة المتجر",
    "side.settings": "الإعدادات",
    "side.upgrade": "ترقية إلى Pro",
    "side.upgradeSub": "نطاق مخصّص · تحليلات متقدمة",
  },
};

const STORAGE_KEY = "ohp.locale";

interface Ctx {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const I18nCtx = React.createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>("en");

  // Hydrate from localStorage and apply lang/dir to <html>.
  React.useEffect(() => {
    try {
      const saved = (localStorage.getItem(STORAGE_KEY) as Locale | null) ?? null;
      if (saved === "ar" || saved === "en") setLocaleState(saved);
    } catch {}
  }, []);

  React.useEffect(() => {
    const dir: "ltr" | "rtl" = locale === "ar" ? "rtl" : "ltr";
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
      document.documentElement.dir = dir;
    }
  }, [locale]);

  function setLocale(l: Locale) {
    setLocaleState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {}
  }

  function t(key: string) {
    return dicts[locale][key] ?? dicts.en[key] ?? key;
  }

  return (
    <I18nCtx.Provider value={{ locale, setLocale, t, dir: locale === "ar" ? "rtl" : "ltr" }}>
      {children}
    </I18nCtx.Provider>
  );
}

export function useI18n() {
  const ctx = React.useContext(I18nCtx);
  if (!ctx) {
    // Sensible fallback if provider hasn't mounted yet.
    return {
      locale: "en" as Locale,
      setLocale: () => {},
      t: (k: string) => dicts.en[k] ?? k,
      dir: "ltr" as const,
    };
  }
  return ctx;
}
