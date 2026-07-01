"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import {
  LayoutDashboard,
  Package,
  Boxes,
  ShoppingBag,
  Users,
  MessageSquare,
  Radio,
  BarChart3,
  Palette,
  Settings,
  ExternalLink,
  Sparkles,
  Gift,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/lib/i18n";

type NavItem = {
  href: string;
  label: string;     // i18n key
  groupKey?: string; // i18n key for group header
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
};

const nav: NavItem[] = [
  { href: "/dashboard", label: "side.dashboard", icon: LayoutDashboard },

  { href: "/dashboard/orders", label: "side.orders", icon: ShoppingBag, badge: "3", groupKey: "side.group.sell" },
  { href: "/dashboard/products", label: "side.products", icon: Package, groupKey: "side.group.sell" },
  { href: "/dashboard/inventory", label: "side.inventory", icon: Boxes, groupKey: "side.group.sell" },

  { href: "/dashboard/customers", label: "side.customers", icon: Users, groupKey: "side.group.engage" },
  { href: "/dashboard/messages", label: "side.messages", icon: MessageSquare, badge: "3", groupKey: "side.group.engage" },
  { href: "/dashboard/channels", label: "side.channels", icon: Radio, groupKey: "side.group.engage" },
  { href: "/dashboard/refer", label: "side.refer", icon: Gift, groupKey: "side.group.engage" },

  { href: "/dashboard/analytics", label: "side.analytics", icon: BarChart3, groupKey: "side.group.optimize" },
  { href: "/dashboard/storefront", label: "side.storefront", icon: Palette, groupKey: "side.group.optimize" },
  { href: "/dashboard/settings", label: "side.settings", icon: Settings, groupKey: "side.group.optimize" },
];

/** Renders the desktop fixed sidebar AND a mobile slide-in drawer. */
export function Sidebar({
  mobileOpen = false,
  onMobileClose,
  storeName,
  storeSlug,
}: {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  storeName?: string | null;
  storeSlug?: string | null;
} = {}) {
  const displayName = storeName ?? "My store";
  const displaySlug = storeSlug ?? "your-store";
  const pathname = usePathname();
  const { t } = useI18n();

  // Close drawer on route change.
  React.useEffect(() => {
    onMobileClose?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const content = (
    <>
      <div className="flex items-center justify-between gap-2 px-5 py-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-2xl bg-ink-950 shadow-crisp ring-1 ring-inset ring-white/[0.08]">
            <span className="text-base font-black text-white">o</span>
          </div>
          <span className="text-xl font-extrabold tracking-tight">ohp</span>
        </Link>
        {/* Mobile close button */}
        <button
          onClick={onMobileClose}
          aria-label="Close menu"
          className="grid h-10 w-10 place-items-center rounded-xl hover:bg-ink-100 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Store switcher */}
      <Link
        href="/dashboard/settings"
        className="group mx-3 mb-2 flex items-center gap-3 rounded-2xl border border-ink-100 bg-ink-50/50 px-3 py-2.5 transition hover:border-ink-200 hover:bg-ink-100"
      >
        <Avatar name={displayName} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-ink-900">{displayName}</p>
          <p className="truncate text-[11px] text-ink-500">ohp.co/{displaySlug}</p>
        </div>
        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-ink-400 group-hover:text-ink-700" />
      </Link>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
        {nav.map((item, i) => {
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
          const prevGroup = i > 0 ? nav[i - 1].groupKey : undefined;
          const showHeader = item.groupKey && item.groupKey !== prevGroup;
          return (
            <div key={item.href}>
              {showHeader && (
                <p className="mt-3 mb-1 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-400">
                  {t(item.groupKey!)}
                </p>
              )}
              <Link
                href={item.href}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-all",
                  active
                    ? "bg-ink-950 text-white shadow-crisp ring-1 ring-inset ring-white/[0.06]"
                    : "text-ink-700 hover:bg-ink-100 hover:text-ink-900"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span className="flex-1">{t(item.label)}</span>
                {item.badge && (
                  <span className={cn(
                    "grid min-w-5 h-5 place-items-center rounded-full px-1.5 text-[10px] font-bold",
                    active
                      ? "bg-white/15 text-white"
                      : "bg-ink-900 text-white"
                  )}>
                    {item.badge}
                  </span>
                )}
              </Link>
            </div>
          );
        })}
      </nav>

      {/* Compact upgrade pill */}
      <Link
        href="/dashboard/upgrade"
        className="group mx-3 mb-3 flex items-center gap-3 rounded-2xl border border-butter-200 bg-gradient-to-br from-butter-50 to-butter-100 p-3 transition hover:border-butter-300 hover:shadow-soft"
      >
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-ink-950 text-butter-400 shadow-crisp">
          <Sparkles className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="text-xs font-bold text-ink-900">{t("side.upgrade")}</p>
            <Badge variant="butter">–30%</Badge>
          </div>
          <p className="text-[10px] text-ink-600">{t("side.upgradeSub")}</p>
        </div>
      </Link>
    </>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-ink-100 bg-white lg:flex">
        {content}
      </aside>

      {/* Mobile slide-in drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-ink-950/40 backdrop-blur-sm lg:hidden"
              onClick={onMobileClose}
            />
            <motion.aside
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 280 }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-ink-100 bg-white lg:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
