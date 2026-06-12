"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, ShoppingBag, MessageSquare, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/dashboard/orders", label: "Orders", icon: ShoppingBag },
  { href: "/dashboard/products", label: "Products", icon: Package },
  { href: "/dashboard/messages", label: "Inbox", icon: MessageSquare },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-3 z-30 mx-auto flex w-fit items-center gap-1 rounded-full border border-ink-100 bg-white/85 p-1.5 shadow-pop backdrop-blur-xl lg:hidden">
      {items.map((it) => {
        const active =
          it.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            className={cn(
              "grid h-11 w-11 place-items-center rounded-full transition-colors",
              active ? "bg-ink-900 text-white" : "text-ink-500 hover:text-ink-900"
            )}
          >
            <it.icon className="h-4 w-4" />
          </Link>
        );
      })}
    </nav>
  );
}
