"use client";

import * as React from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type {
  WelcomePopupConfig,
  AgeGateConfig,
  CookieConsentConfig,
} from "@/lib/storefront-theme";

function makeKey(slug: string, kind: string) {
  return `ohp:${slug}:${kind}`;
}

export function WelcomePopup({ config, slug }: { config: WelcomePopupConfig; slug: string }) {
  const [open, setOpen] = React.useState(false);
  const [email, setEmail] = React.useState("");
  React.useEffect(() => {
    if (!config.enabled) return;
    try {
      const seen = localStorage.getItem(makeKey(slug, "welcome"));
      if (!seen) setOpen(true);
    } catch {}
  }, [config.enabled, slug]);
  if (!config.enabled || !open) return null;
  const close = () => {
    try { localStorage.setItem(makeKey(slug, "welcome"), "1"); } catch {}
    setOpen(false);
  };
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-ink-950/50 p-4">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <button aria-label="Close" onClick={close} className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full hover:bg-ink-100">
          <X className="h-4 w-4" />
        </button>
        <h2 className="font-display text-2xl font-black text-ink-900">
          {config.title || "Welcome 🎁"}
        </h2>
        {config.body && <p className="mt-2 text-sm text-ink-600">{config.body}</p>}
        {config.emailCapture && (
          <div className="mt-4">
            <Input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        )}
        <div className="mt-5 flex gap-2">
          {config.ctaText && (
            <a href={config.ctaLink ?? "#"} target={config.ctaLink?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex-1">
              <Button variant="brand" className="w-full" onClick={close}>{config.ctaText}</Button>
            </a>
          )}
          <Button variant="outline" onClick={close}>Not now</Button>
        </div>
      </div>
    </div>
  );
}

export function AgeGate({ config, slug }: { config: AgeGateConfig; slug: string }) {
  const [pass, setPass] = React.useState(true);
  React.useEffect(() => {
    if (!config.enabled) return;
    try {
      const ok = localStorage.getItem(makeKey(slug, "age"));
      if (!ok) setPass(false);
    } catch {}
  }, [config.enabled, slug]);
  if (!config.enabled || pass) return null;
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-ink-950 p-6 text-center text-white">
      <div className="max-w-md">
        <h2 className="font-display text-3xl font-black">{config.minAge}+ only</h2>
        <p className="mt-3 text-white/80">
          {config.message || `You must be at least ${config.minAge} to enter this shop.`}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button
            variant="brand"
            size="lg"
            onClick={() => {
              try { localStorage.setItem(makeKey(slug, "age"), "1"); } catch {}
              setPass(true);
            }}
          >
            I'm {config.minAge} or older
          </Button>
          <a href="https://www.google.com" className="rounded-full border border-white/30 px-5 py-3 text-sm font-bold text-white/70 hover:bg-white/10">
            Leave
          </a>
        </div>
      </div>
    </div>
  );
}

export function CookieConsent({ config, slug }: { config: CookieConsentConfig; slug: string }) {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    if (!config.enabled) return;
    try {
      const ok = localStorage.getItem(makeKey(slug, "cookies"));
      if (!ok) setShow(true);
    } catch {}
  }, [config.enabled, slug]);
  if (!config.enabled || !show) return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-2xl bg-ink-900 p-4 text-white shadow-2xl">
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <p className="flex-1 text-sm">{config.text || "We use cookies to improve your experience."}</p>
        <Button
          variant="brand"
          onClick={() => {
            try { localStorage.setItem(makeKey(slug, "cookies"), "1"); } catch {}
            setShow(false);
          }}
        >
          {config.acceptLabel || "Got it"}
        </Button>
      </div>
    </div>
  );
}
