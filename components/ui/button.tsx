"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold tracking-tight transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-900/20 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] select-none",
  {
    variants: {
      variant: {
        // Primary — clean solid black with subtle inset highlight.
        // Primary — neutral dark. Used for secondary strong actions.
        primary:
          "bg-ink-900 text-white hover:bg-ink-800 shadow-crisp ring-1 ring-inset ring-white/[0.08]",
        // Brand — the Take App green. The main CTA everywhere.
        brand:
          "bg-brand-500 text-white hover:bg-brand-600 shadow-pop ring-1 ring-inset ring-white/[0.12]",
        secondary:
          "bg-ink-100 text-ink-900 hover:bg-ink-200 ring-1 ring-inset ring-ink-200/60",
        outline:
          "border border-ink-200 bg-white text-ink-900 hover:bg-ink-50 hover:border-ink-300",
        ghost:
          "text-ink-700 hover:bg-ink-100 hover:text-ink-900",
        destructive:
          "bg-red-600 text-white hover:bg-red-700 shadow-crisp ring-1 ring-inset ring-white/[0.08]",
        mint:
          "bg-mint-600 text-white hover:bg-mint-700 shadow-crisp ring-1 ring-inset ring-white/[0.08]",
        gold:
          "bg-butter-400 text-ink-900 hover:bg-butter-300 shadow-crisp ring-1 ring-inset ring-black/[0.08]",
      },
      size: {
        // sm stays 36px for dense desktop toolbars (mouse-targeted).
        sm: "h-9 rounded-xl px-3.5 text-[13px]",
        // md is the default — 44px, meets the mobile tap-target minimum.
        md: "h-11 rounded-xl px-4 text-sm",
        lg: "h-12 rounded-xl px-6 text-[15px]",
        xl: "h-14 rounded-2xl px-7 text-base",
        icon: "h-11 w-11 rounded-xl",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, leftIcon, rightIcon, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : leftIcon ? (
          <span className="-ml-0.5 shrink-0">{leftIcon}</span>
        ) : null}
        {children}
        {!loading && rightIcon ? (
          <span className="-mr-0.5 shrink-0">{rightIcon}</span>
        ) : null}
      </button>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
