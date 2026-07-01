"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, LayoutDashboard, X } from "lucide-react";

/**
 * Floating super-admin tap.
 * Shows on landing + login pages only; hides on dashboard/storefront/admin.
 */
export function QuickAccess() {
  const pathname = usePathname();
  const [dismissed, setDismissed] = React.useState(false);

  const visible =
    !dismissed && (pathname === "/" || pathname.startsWith("/login"));
  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ type: "spring", damping: 22, stiffness: 280, delay: 0.4 }}
        className="fixed bottom-4 right-4 z-[60] flex items-center gap-1.5"
      >
        <Link
          href="/dashboard"
          onClick={() => {
            try {
              sessionStorage.setItem("ohp.superAdmin", "true");
            } catch {}
          }}
          className="group flex items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-4 text-ink-900 shadow-2xl ring-1 ring-ink-200 transition hover:scale-[1.03] hover:ring-brand-300"
          style={{ boxShadow: "0 16px 40px -8px rgba(15,23,42,0.25)" }}
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-ink-100">
            <LayoutDashboard className="h-4 w-4 text-ink-700" strokeWidth={2.5} />
          </span>
          <div className="text-left leading-tight">
            <p className="text-[9px] font-bold uppercase tracking-wider text-ink-500">
              Quick
            </p>
            <p className="text-xs font-bold">Dashboard</p>
          </div>
        </Link>
        <Link
          href="/super-admin"
          className="group flex items-center gap-2.5 rounded-full bg-ink-900 py-2 pl-2 pr-4 text-white shadow-2xl ring-2 ring-brand-300/30 transition hover:scale-[1.03] hover:ring-brand-300/60"
          style={{ boxShadow: "0 16px 40px -8px rgba(15,23,42,0.45)" }}
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 shadow-inner">
            <Shield className="h-4 w-4 text-white" strokeWidth={2.5} />
          </span>
          <div className="text-left leading-tight">
            <p className="text-[9px] font-bold uppercase tracking-wider text-brand-300">
              Admin
            </p>
            <p className="text-xs font-bold">Super admin</p>
          </div>
        </Link>
        <button
          onClick={() => setDismissed(true)}
          aria-label="Hide admin button"
          className="grid h-8 w-8 place-items-center rounded-full bg-ink-900/80 text-white/70 shadow-lg transition hover:bg-ink-900 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
