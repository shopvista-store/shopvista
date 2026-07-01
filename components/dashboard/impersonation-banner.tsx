"use client";

import * as React from "react";
import Link from "next/link";
import { ShieldAlert, X } from "lucide-react";

const KEY = "ohp.impersonating";

/** Banner shown across the dashboard when admin is viewing as a seller. */
export function ImpersonationBanner() {
  const [as, setAs] = React.useState<string | null>(null);

  React.useEffect(() => {
    try {
      setAs(sessionStorage.getItem(KEY));
    } catch {}
  }, []);

  if (!as) return null;

  function stop() {
    try {
      sessionStorage.removeItem(KEY);
    } catch {}
    window.location.href = "/admin/stores";
  }

  return (
    <div className="sticky top-0 z-40 flex items-center gap-2 bg-butter-400 px-4 py-2 text-ink-950 shadow-sm">
      <ShieldAlert className="h-4 w-4 shrink-0" />
      <p className="flex-1 truncate text-xs font-bold sm:text-sm">
        Impersonating <span className="font-mono">{as}</span> — actions affect this store as if you were the owner.
      </p>
      <Link
        href="/admin/stores"
        className="hidden text-xs font-bold underline-offset-2 hover:underline sm:inline"
      >
        Back to admin
      </Link>
      <button
        onClick={stop}
        aria-label="Stop impersonating"
        className="grid h-7 w-7 place-items-center rounded-full hover:bg-ink-950/10"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
