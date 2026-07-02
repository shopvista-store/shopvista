"use client";

import * as React from "react";
import { Smartphone, Monitor, RotateCw } from "lucide-react";
import type { StorefrontTheme } from "@/lib/storefront-theme";
import { cn } from "@/lib/utils";

interface Props {
  slug: string;
  storeName: string;
  emoji: string;
  logoUrl?: string;
  coverImageUrl?: string;
  themeGradient?: string;
  themeColor?: string;
  theme: StorefrontTheme;
}

/**
 * Renders the live storefront in an iframe next to the editor.
 * We reload on-demand (button) — no continuous refresh, so it stays
 * fast even while typing.
 */
export function LivePreview({
  slug,
  storeName,
  emoji,
  logoUrl,
  coverImageUrl,
  themeGradient,
  themeColor,
  theme,
}: Props) {
  const [device, setDevice] = React.useState<"mobile" | "desktop">("mobile");
  const [reloadKey, setReloadKey] = React.useState(0);

  // Debounced iframe reload — 800ms after last edit.
  const editSig = JSON.stringify({ logoUrl, coverImageUrl, themeGradient, themeColor, theme });
  React.useEffect(() => {
    const t = setTimeout(() => setReloadKey((k) => k + 1), 800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editSig]);

  const width = device === "mobile" ? 375 : 1024;
  const height = 720;

  return (
    <div className="rounded-3xl border border-ink-100 bg-white p-3 shadow-card">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-500">
          Live preview
        </p>
        <div className="flex items-center gap-1">
          <button
            aria-label="Reload"
            onClick={() => setReloadKey((k) => k + 1)}
            className="grid h-7 w-7 place-items-center rounded-lg text-ink-500 hover:bg-ink-100"
          >
            <RotateCw className="h-3.5 w-3.5" />
          </button>
          <div className="flex rounded-lg bg-ink-100 p-0.5">
            <button
              onClick={() => setDevice("mobile")}
              className={cn(
                "grid h-7 w-7 place-items-center rounded-md transition",
                device === "mobile" ? "bg-white shadow" : "text-ink-500"
              )}
              aria-label="Mobile"
            >
              <Smartphone className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setDevice("desktop")}
              className={cn(
                "grid h-7 w-7 place-items-center rounded-md transition",
                device === "desktop" ? "bg-white shadow" : "text-ink-500"
              )}
              aria-label="Desktop"
            >
              <Monitor className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid place-items-center overflow-hidden rounded-2xl bg-ink-50">
        <div
          style={{
            width,
            height,
            transform: device === "desktop" ? "scale(0.42)" : "scale(0.85)",
            transformOrigin: "top center",
          }}
        >
          <iframe
            key={reloadKey}
            src={`/${slug}?_t=${reloadKey}`}
            title={`${storeName} preview`}
            className="border-0 bg-white"
            style={{ width, height }}
          />
        </div>
      </div>
      <p className="mt-2 text-center text-[10px] text-ink-400">
        Preview refreshes 0.8s after your last edit. Only saved changes reload here.
      </p>
    </div>
  );
}
