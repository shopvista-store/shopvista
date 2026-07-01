"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield,
  LayoutDashboard,
  Store,
  ReceiptText,
  CreditCard,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/stores", label: "Stores", icon: Store },
  { href: "/admin/orders", label: "Orders", icon: ReceiptText },
  { href: "/admin/plans", label: "Plans", icon: CreditCard },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => setOpen(false), [pathname]);

  const SidebarContent = (
    <>
      <div className="flex items-center justify-between px-5 py-4">
        <Link href="/admin" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-pop">
            <Shield className="h-4 w-4 text-white" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-extrabold text-ink-900">ohp · admin</p>
            <p className="text-[10px] text-ink-500">Platform owner</p>
          </div>
        </Link>
        <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-xl hover:bg-ink-100 lg:hidden" aria-label="Close menu">
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex-1 space-y-0.5 px-3 pt-2">
        {nav.map((item) => {
          const active =
            item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
                active
                  ? "bg-ink-950 text-white shadow-crisp"
                  : "text-ink-700 hover:bg-ink-100 hover:text-ink-900"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <Link
        href="/dashboard"
        className="mx-3 mt-3 rounded-2xl border border-ink-200 bg-ink-50 px-3 py-2.5 text-center text-xs font-semibold text-ink-700 hover:bg-ink-100"
      >
        ← Back to seller view
      </Link>
      <a
        href="/admin/logout"
        className="m-3 rounded-2xl border border-red-200 bg-red-50 px-3 py-2.5 text-center text-xs font-semibold text-red-700 hover:bg-red-100"
      >
        Sign out
      </a>
    </>
  );

  return (
    <div className="min-h-screen bg-ink-50/40">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-ink-100 bg-white lg:flex">
        {SidebarContent}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="bd"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-ink-950/40 lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              key="dr"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 280 }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-ink-100 bg-white lg:hidden"
            >
              {SidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-ink-100 bg-white/80 px-3 backdrop-blur-xl sm:px-6 lg:px-10">
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="grid h-11 w-11 place-items-center rounded-xl text-ink-700 hover:bg-ink-100 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <p className="text-sm font-bold text-ink-900">Platform admin</p>
          <span className="ml-auto rounded-full bg-brand-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-700">
            Super admin
          </span>
        </header>
        <main className="px-4 pb-10 pt-6 sm:px-6 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
