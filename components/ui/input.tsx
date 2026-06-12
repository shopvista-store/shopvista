"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leftAdornment?: React.ReactNode;
  rightAdornment?: React.ReactNode;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", leftAdornment, rightAdornment, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <div
          className={cn(
            "group flex h-12 w-full items-center gap-2 rounded-2xl border-2 border-ink-200 bg-white px-4 transition-all duration-200",
            "focus-within:border-brand-500 focus-within:shadow-ring",
            "hover:border-ink-300",
            error && "border-red-400 focus-within:border-red-500 focus-within:shadow-[0_0_0_4px_rgba(239,68,68,0.15)]",
            className
          )}
        >
          {leftAdornment && (
            <span className="shrink-0 text-ink-400 group-focus-within:text-ink-600">
              {leftAdornment}
            </span>
          )}
          <input
            ref={ref}
            type={type}
            className="h-full w-full bg-transparent text-[15px] text-ink-900 placeholder:text-ink-400 focus:outline-none"
            {...props}
          />
          {rightAdornment && (
            <span className="shrink-0 text-ink-400">{rightAdornment}</span>
          )}
        </div>
        {error && <p className="mt-1.5 text-xs font-medium text-red-500">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: string }
>(({ className, error, ...props }, ref) => {
  return (
    <div className="w-full">
      <textarea
        ref={ref}
        className={cn(
          "w-full rounded-2xl border-2 border-ink-200 bg-white p-4 text-[15px] text-ink-900 placeholder:text-ink-400 transition-all duration-200",
          "focus:border-brand-500 focus:shadow-ring focus:outline-none",
          "hover:border-ink-300",
          error && "border-red-400 focus:border-red-500",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs font-medium text-red-500">{error}</p>}
    </div>
  );
});
Textarea.displayName = "Textarea";

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("mb-1.5 block text-sm font-semibold text-ink-800", className)}
      {...props}
    />
  );
}
