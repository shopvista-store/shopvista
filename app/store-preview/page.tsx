"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Store } from "lucide-react";
import { getMyStore, type MyStore } from "@/lib/my-store";
import { StoreHeader } from "@/components/storefront/store-header";
import { StorefrontGrid } from "@/components/storefront/storefront-grid";
import { CartButton } from "@/components/storefront/cart-button";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

export default function StorePreviewPage() {
  const [data, setData] = React.useState<MyStore | null | "loading">("loading");

  React.useEffect(() => {
    setData(getMyStore());
  }, []);

  if (data === "loading") {
    return (
      <div className="grid min-h-screen place-items-center bg-white">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-ink-200 border-t-ink-900" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="grid min-h-screen place-items-center bg-ink-50 px-4">
        <div className="w-full max-w-md">
          <EmptyState
            icon={<Store className="h-7 w-7" />}
            title="No store yet"
            description="Create one in the trial flow first — it only takes a minute."
            action={
              <Link href="/onboarding">
                <Button variant="brand">Create a store</Button>
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Preview banner */}
      <div className="sticky top-0 z-40 flex items-center justify-between gap-3 bg-ink-900 px-4 py-2 text-white">
        <span className="text-xs font-semibold text-white/70">
          Preview · this is your live storefront
        </span>
        <Link href="/dashboard">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white transition hover:bg-white/20">
            <ArrowLeft className="h-3 w-3" /> Dashboard
          </span>
        </Link>
      </div>

      <StoreHeader store={data.store} />
      <main className="pb-32">
        <div className="container-page mt-8 sm:mt-10">
          <StorefrontGrid store={data.store} categories={data.categories} products={data.products} />
        </div>
      </main>
      <CartButton store={data.store} />
    </div>
  );
}
