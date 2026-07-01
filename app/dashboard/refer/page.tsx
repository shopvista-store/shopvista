"use client";

import * as React from "react";
import Link from "next/link";
import { Gift, Copy, MessageCircle, Check, Sparkles, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getMyStore } from "@/lib/my-store";

export default function ReferPage() {
  const [code, setCode] = React.useState<string>("loading");
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    const me = getMyStore();
    setCode(me?.account?.referralCode ?? "your-code");
  }, []);

  const baseUrl =
    typeof window !== "undefined" ? `${window.location.origin}/onboarding` : "https://ohp.app/onboarding";
  const link = `${baseUrl}?ref=${code}`;

  function copy() {
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      toast.success("Link copied");
      setTimeout(() => setCopied(false), 1800);
    });
  }

  function shareWhatsApp() {
    const msg = `Hey! I'm using ohp to take orders for my shop — it's free and takes 60 seconds. Use my link, we both get Studio free for 30 days: ${link}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank");
  }

  // Mock stats — wire to real counts once Supabase is in.
  const stats = { invited: 0, signed: 0, rewarded: 0 };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
          Refer &amp; earn
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Invite another seller — when they create a store, you both get Studio free for 30 days.
        </p>
      </div>

      {/* Hero card */}
      <Card>
        <CardContent className="grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-700">
              <Sparkles className="h-3 w-3" /> 30 days of Studio, both sides
            </div>
            <h2 className="mt-3 font-display text-2xl font-black text-ink-900 sm:text-3xl">
              Your invite link
            </h2>
            <p className="mt-1 text-sm text-ink-500">
              Anyone who signs up via this link credits you the bonus automatically.
            </p>
            <div className="mt-4 flex items-stretch gap-2 rounded-2xl border-2 border-ink-200 bg-white p-1 pl-3">
              <span className="flex-1 self-center truncate font-mono text-sm text-ink-800">
                {link}
              </span>
              <Button
                variant="primary"
                size="md"
                onClick={copy}
                leftIcon={copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              >
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button
                variant="mint"
                size="md"
                onClick={shareWhatsApp}
                leftIcon={<MessageCircle className="h-3.5 w-3.5" />}
              >
                Share on WhatsApp
              </Button>
              <Button
                variant="outline"
                size="md"
                onClick={() => {
                  if (navigator.share) navigator.share({ title: "ohp", url: link }).catch(() => {});
                  else copy();
                }}
                leftIcon={<Share2 className="h-3.5 w-3.5" />}
              >
                Share…
              </Button>
            </div>
          </div>

          <div className="grid h-32 w-32 place-items-center rounded-3xl bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-pop">
            <Gift className="h-12 w-12" />
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard label="Invited" value={stats.invited} />
        <StatCard label="Signed up" value={stats.signed} />
        <StatCard label="Months earned" value={stats.rewarded} />
      </div>

      {/* How it works */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-ink-500">
            How it works
          </h3>
          <ol className="mt-4 space-y-3">
            {[
              "Share your link with another small business owner.",
              "They create a free store using your link.",
              "Both of you get Studio free for 30 days — automatically.",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-500 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <p className="text-sm text-ink-700">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[11px] text-ink-500">
            Limits: max 10 referrals per month. Self-referrals don't count. Studio months stack.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <CardContent className="p-4 text-center">
        <p className="font-display text-2xl font-black text-ink-900">{value}</p>
        <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-ink-500">{label}</p>
      </CardContent>
    </Card>
  );
}
