"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  group?: string;
};

const nav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },

  { href: "/dashboard/orders", label: "Orders", icon: ShoppingBag, badge: "3", group: "Sell" },
  { href: "/dashboard/products", label: "Products", icon: Package, group: "Sell" },
  { href: "/dashboard/inventory", label: "Inventory", icon: Boxes, group: "Sell" },

  { href: "/dashboard/customers", label: "Customers", icon: Users, group: "Engage" },
  { href: "/dashboard/messages", label: "Messages", icon: MessageSquare, badge: "3", group: "Engage" },
  { href: "/dashboard/channels", label: "Sales channels", icon: Radio, group: "Engage" },

  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3, group: "Optimize" },
  { href: "/dashboard/storefront", label: "Storefront", icon: Palette, group: "Optimize" },
  { href: "/dashboard/settings", label: "Settings", icon: Settings, group: "Optimize" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-ink-100 bg-white lg:flex">
      <div className="flex items-center gap-2 px-5 py-4">
        <div className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-2xl bg-ink-950 shadow-crisp ring-1 ring-inset ring-white/[0.08]">
          <span className="text-base font-black text-white">o</span>
        </div>
        <span className="text-xl font-extrabold tracking-tight">ohp</span>
      </div>

      {/* Store switcher */}
      <Link
        href="/dashboard/settings"
        className="group mx-3 mb-2 flex items-center gap-3 rounded-2xl border border-ink-100 bg-ink-50/50 px-3 py-2.5 transition hover:border-ink-200 hover:bg-ink-100"
      >
        <Avatar name="Sugar Cloud" size="sm" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-ink-900">Sugar Cloud</p>
          <p className="truncate text-[11px] text-ink-500">ohp.co/sugarcloud</p>
        </div>
        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-ink-400 group-hover:text-ink-700" />
      </Link>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
        {nav.map((item, i) => {
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
          const prevGroup = i > 0 ? nav[i - 1].group : undefined;
          const showHeader = item.group && item.group !== prevGroup;
          return (
            <div key={item.href}>
              {showHeader && (
                <p className="mt-3 mb-1 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-400">
                  {item.group}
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
                <span className="flex-1">{item.label}</span>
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
        href="/dashboard/settings/billing"
        className="group mx-3 mb-3 flex items-center gap-3 rounded-2xl border border-butter-200 bg-gradient-to-br from-butter-50 to-butter-100 p-3 transition hover:border-butter-300 hover:shadow-soft"
      >
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-ink-950 text-butter-400 shadow-crisp">
          <Sparkles className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="text-xs font-bold text-ink-900">Upgrade to Pro</p>
            <Badge variant="butter">–30%</Badge>
          </div>
          <p className="text-[10px] text-ink-600">Custom domain · analytics+</p>
        </div>
      </Link>
    </aside>
  );
}
