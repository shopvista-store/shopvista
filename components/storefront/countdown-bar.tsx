"use client";

import * as React from "react";
import type { CountdownConfig } from "@/lib/storefront-theme";

function fmt(diffMs: number): string {
  if (diffMs <= 0) return "00:00:00";
  const s = Math.floor(diffMs / 1000);
  const days = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => n.toString().padStart(2, "0");
  if (days > 0) return `${days}d ${pad(h)}:${pad(m)}:${pad(sec)}`;
  return `${pad(h)}:${pad(m)}:${pad(sec)}`;
}

export function CountdownBar({ config }: { config: CountdownConfig }) {
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    if (!config.enabled || !config.endsAt) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [config.enabled, config.endsAt]);

  if (!config.enabled) return null;
  const ends = config.endsAt ? new Date(config.endsAt).getTime() : NaN;
  if (Number.isNaN(ends)) return null;
  const diff = ends - now;
  if (diff <= 0) return null;
  return (
    <div
      className="px-4 py-2 text-center text-sm font-bold"
      style={{ backgroundColor: config.bgColor ?? "#f59e0b", color: config.fgColor ?? "#101828" }}
    >
      ⏰ {config.text || "Ends in"} <span className="font-mono">{fmt(diff)}</span>
    </div>
  );
}
