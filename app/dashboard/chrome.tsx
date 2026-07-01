"use client";

import * as React from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";
import { ImpersonationBanner } from "@/components/dashboard/impersonation-banner";

export function DashboardChrome({
  storeName,
  storeSlug,
  children,
}: {
  storeName: string | null;
  storeSlug: string | null;
  children: React.ReactNode;
}) {
  const [navOpen, setNavOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-ink-50/40">
      <ImpersonationBanner />
      <Sidebar
        mobileOpen={navOpen}
        onMobileClose={() => setNavOpen(false)}
        storeName={storeName}
        storeSlug={storeSlug}
      />
      <div className="lg:pl-64">
        <Topbar onOpenNav={() => setNavOpen(true)} storeName={storeName} storeSlug={storeSlug} />
        <main
          className="px-4 pt-5 sm:px-6 sm:pt-6 lg:px-10"
          style={{ paddingBottom: "max(2.5rem, env(safe-area-inset-bottom))" }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
