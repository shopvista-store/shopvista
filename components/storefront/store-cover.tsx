"use client";

import * as React from "react";
import type { DemoStore } from "@/lib/demo/data";

interface Props {
  store: DemoStore;
  className?: string;
}

/**
 * Renders the store's hero backdrop.
 * Priority: video > image > theme gradient.
 */
export function StoreCover({ store, className }: Props) {
  // Cover video can be either store.coverVideo (legacy) or theme.coverVideoUrl.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const themeVideo = (store.theme as any)?.coverVideoUrl as string | undefined;
  if (themeVideo) {
    return (
      <div className={`relative h-56 overflow-hidden sm:h-72 ${className ?? ""}`}>
        <video autoPlay muted loop playsInline poster={store.coverImage} className="absolute inset-0 h-full w-full object-cover">
          <source src={themeVideo} />
        </video>
        <CoverOverlay />
      </div>
    );
  }
  if (store.coverVideo) {
    return (
      <div className={`relative h-56 overflow-hidden sm:h-72 ${className ?? ""}`}>
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={store.coverImage}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={store.coverVideo} />
        </video>
        <CoverOverlay />
      </div>
    );
  }

  if (store.coverImage) {
    return (
      <div className={`relative h-56 overflow-hidden sm:h-72 ${className ?? ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={store.coverImage}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <CoverOverlay />
      </div>
    );
  }

  return (
    <div className={`relative h-56 overflow-hidden bg-gradient-to-br sm:h-72 ${store.coverGradient} ${className ?? ""}`}>
      <CoverOverlay textured />
    </div>
  );
}

function CoverOverlay({ textured = false }: { textured?: boolean }) {
  return (
    <>
      {textured && <div className="absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay" />}
      <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/70" />
    </>
  );
}
