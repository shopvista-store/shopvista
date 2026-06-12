"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (v: string) => void;
  length?: number;
}

export function OtpInput({ value, onChange, length = 6 }: Props) {
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);

  function setDigit(i: number, d: string) {
    const next = value.split("");
    next[i] = d;
    const joined = next.join("").slice(0, length);
    onChange(joined);
  }

  function onKey(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !value[i] && i > 0) {
      refs.current[i - 1]?.focus();
    } else if (e.key === "ArrowLeft" && i > 0) {
      refs.current[i - 1]?.focus();
    } else if (e.key === "ArrowRight" && i < length - 1) {
      refs.current[i + 1]?.focus();
    }
  }

  function onInput(i: number, e: React.ChangeEvent<HTMLInputElement>) {
    const d = e.target.value.replace(/\D/g, "").slice(-1);
    setDigit(i, d);
    if (d && i < length - 1) refs.current[i + 1]?.focus();
  }

  function onPaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    onChange(text);
    refs.current[Math.min(text.length, length - 1)]?.focus();
  }

  return (
    <div className="flex gap-2 sm:gap-2.5" onPaste={onPaste}>
      {Array.from({ length }).map((_, i) => {
        const d = value[i] ?? "";
        return (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            inputMode="numeric"
            autoComplete="one-time-code"
            value={d}
            onChange={(e) => onInput(i, e)}
            onKeyDown={(e) => onKey(i, e)}
            onFocus={(e) => e.target.select()}
            className={cn(
              "h-14 w-full rounded-2xl border-2 border-ink-200 bg-white text-center text-2xl font-bold text-ink-900 transition-all duration-150",
              "focus:border-brand-500 focus:shadow-ring focus:outline-none",
              "hover:border-ink-300",
              d && "border-brand-300 bg-brand-50"
            )}
            maxLength={1}
          />
        );
      })}
    </div>
  );
}
