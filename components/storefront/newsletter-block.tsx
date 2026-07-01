"use client";

import * as React from "react";
import { toast } from "sonner";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { NewsletterConfig } from "@/lib/storefront-theme";

export function NewsletterBlock({ config }: { config: NewsletterConfig }) {
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);
  if (!config.enabled) return null;
  return (
    <section className="container-page mt-12">
      <div className="mx-auto max-w-2xl rounded-3xl border border-ink-100 bg-gradient-to-br from-ink-50 to-white p-6 text-center sm:p-8">
        <h2 className="font-display text-2xl font-black tracking-tight text-ink-900 sm:text-3xl">
          {config.title || "Get drops first"}
        </h2>
        <p className="mt-2 text-sm text-ink-600">{config.subtitle || "No spam. Just the good stuff."}</p>
        {done ? (
          <p className="mt-5 text-sm font-bold text-mint-700">Thanks — you're on the list 🎉</p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email.includes("@")) return toast.error("Add a valid email");
              setDone(true);
              toast.success("Subscribed");
            }}
            className="mt-5 flex flex-col gap-2 sm:flex-row"
          >
            <Input
              type="email"
              leftAdornment={<Mail className="h-4 w-4" />}
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button variant="brand" type="submit">
              {config.buttonText || "Subscribe"}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
