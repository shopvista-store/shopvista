"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Check,
  ExternalLink,
  Copy,
  ArrowRight,
  ShoppingBag,
  MessageCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  WhatsAppIcon,
  TelegramIcon,
  InstagramIcon,
  TikTokIcon,
  FacebookIcon,
  platformBrand,
} from "@/components/icons/platforms";
import { saveChannels } from "@/app/dashboard/actions";
import { cn } from "@/lib/utils";

interface Initial {
  storeSlug: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  telegram: string;
}

type ChannelKey = "whatsapp" | "instagram" | "facebook" | "tiktok" | "telegram";

interface ChannelSpec {
  key: ChannelKey;
  name: string;
  description: string;
  Icon: React.ComponentType<{ className?: string }>;
  bg: string;
  placeholder: string;
  prefix?: string;
  setupSteps: string[];
  helpUrl?: string;
  validate: (v: string) => string | null;
  normalize: (v: string) => string;
  livePreviewUrl?: (v: string) => string;
}

const SPECS: ChannelSpec[] = [
  {
    key: "whatsapp",
    name: "WhatsApp",
    description: "Orders sent from your storefront open a chat with your order pre-typed.",
    Icon: WhatsAppIcon,
    bg: platformBrand.whatsapp.bg,
    placeholder: "+961 3 123 456",
    setupSteps: [
      "Use the same number your customers already know.",
      "Include the country code (e.g. +961 for Lebanon, +971 for UAE).",
      "For higher volume, use WhatsApp Business — same number works.",
    ],
    helpUrl: "https://faq.whatsapp.com/general/chats/how-to-format-a-phone-number",
    validate: (v) => {
      const d = v.replace(/\D/g, "");
      if (!d) return "Phone number is required";
      if (d.length < 7) return "Include the country code (e.g. +961 3 123 456)";
      return null;
    },
    normalize: (v) => {
      const d = v.replace(/\D/g, "");
      return d ? `+${d}` : "";
    },
    livePreviewUrl: (v) => `https://wa.me/${v.replace(/\D/g, "")}`,
  },
  {
    key: "instagram",
    name: "Instagram",
    description: "Buyers can DM you directly — order details are copied to their clipboard.",
    Icon: InstagramIcon,
    bg: platformBrand.instagram.bg,
    placeholder: "your-handle",
    prefix: "@",
    setupSteps: [
      "Grab the handle from your Instagram profile URL — instagram.com/<handle>.",
      "No @, no spaces. Just the username.",
      "A public account works best so buyers can browse posts.",
    ],
    validate: (v) => {
      const clean = v.trim().replace(/^@/, "");
      if (!clean) return "Handle is required";
      if (!/^[\w.]{1,30}$/.test(clean)) return "Handles use letters, numbers, dots and underscores only";
      return null;
    },
    normalize: (v) => v.trim().replace(/^@/, ""),
    livePreviewUrl: (v) => `https://instagram.com/${v.replace(/^@/, "")}`,
  },
  {
    key: "facebook",
    name: "Facebook Messenger",
    description: "Orders open Messenger with your order pre-typed — same as WhatsApp.",
    Icon: FacebookIcon,
    bg: platformBrand.facebook.bg,
    placeholder: "your-page",
    prefix: "/",
    setupSteps: [
      "Use your Facebook Page's username (fb.com/<username>).",
      'If your page has no username yet, set one under "About" on the page.',
      "Personal profiles don't accept m.me deep links — you need a Page.",
    ],
    validate: (v) => {
      const clean = v.trim().replace(/^\//, "").replace(/^@/, "");
      if (!clean) return "Page username is required";
      return null;
    },
    normalize: (v) => v.trim().replace(/^\//, "").replace(/^@/, ""),
    livePreviewUrl: (v) => `https://m.me/${v.replace(/^\//, "").replace(/^@/, "")}`,
  },
  {
    key: "telegram",
    name: "Telegram",
    description: "Chat-first ordering for buyers who prefer Telegram.",
    Icon: TelegramIcon,
    bg: platformBrand.telegram.bg,
    placeholder: "your-handle",
    prefix: "@",
    setupSteps: [
      'Open Telegram → Settings → set a username under "Username".',
      "Use just the handle — no @, no https://.",
    ],
    validate: (v) => {
      const clean = v.trim().replace(/^@/, "");
      if (!clean) return "Handle is required";
      if (!/^[\w]{5,32}$/.test(clean)) return "Telegram handles are 5–32 letters, numbers, underscores";
      return null;
    },
    normalize: (v) => v.trim().replace(/^@/, ""),
    livePreviewUrl: (v) => `https://t.me/${v.replace(/^@/, "")}`,
  },
  {
    key: "tiktok",
    name: "TikTok",
    description: "Adds a TikTok icon to your storefront header — link your videos.",
    Icon: TikTokIcon,
    bg: platformBrand.tiktok.bg,
    placeholder: "your-handle",
    prefix: "@",
    setupSteps: [
      "Copy your handle from tiktok.com/@<handle>.",
      "No @, no spaces.",
      "TikTok doesn't allow pre-filled DMs — buyers open your profile.",
    ],
    validate: (v) => {
      const clean = v.trim().replace(/^@/, "");
      if (!clean) return "Handle is required";
      return null;
    },
    normalize: (v) => v.trim().replace(/^@/, ""),
    livePreviewUrl: (v) => `https://tiktok.com/@${v.replace(/^@/, "")}`,
  },
];

export function ChannelsClient({ initial }: { initial: Initial }) {
  const router = useRouter();
  const [values, setValues] = React.useState<Record<ChannelKey, string>>({
    whatsapp: initial.whatsapp,
    instagram: initial.instagram,
    facebook: initial.facebook,
    tiktok: initial.tiktok,
    telegram: initial.telegram,
  });
  const [pendingKey, setPendingKey] = React.useState<ChannelKey | null>(null);

  const connectedCount = Object.entries(values).filter(([, v]) => v && v.trim()).length;
  const total = SPECS.length;

  async function saveChannel(spec: ChannelSpec) {
    const raw = values[spec.key];
    if (raw && raw.trim()) {
      const err = spec.validate(raw);
      if (err) return toast.error(err);
    }
    const normalized = raw ? spec.normalize(raw) : "";

    setPendingKey(spec.key);
    const res = await saveChannels({ [spec.key]: normalized });
    setPendingKey(null);
    if ("error" in res && res.error) {
      toast.error(res.error);
      return;
    }
    setValues((v) => ({ ...v, [spec.key]: normalized }));
    toast.success(normalized ? `${spec.name} connected` : `${spec.name} disconnected`);
    router.refresh();
  }

  function disconnect(spec: ChannelSpec) {
    setValues((v) => ({ ...v, [spec.key]: "" }));
    void saveChannel({ ...spec, normalize: () => "" } as ChannelSpec);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
          Sales channels
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Connect chat channels so buyers can send orders wherever they hang out.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <StatCard label="Connected" value={`${connectedCount}/${total}`} />
        <StatCard label="Primary" value={values.whatsapp ? "WhatsApp" : values.instagram ? "Instagram" : values.facebook ? "Messenger" : "—"} />
        <StatCard label="Storefront" value={`ohp.co/${initial.storeSlug}`} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {SPECS.map((spec, i) => (
          <motion.div
            key={spec.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: i * 0.03 }}
          >
            <ChannelCard
              spec={spec}
              value={values[spec.key]}
              onChange={(v) => setValues((s) => ({ ...s, [spec.key]: v }))}
              onSave={() => saveChannel(spec)}
              onDisconnect={() => disconnect(spec)}
              busy={pendingKey === spec.key}
            />
          </motion.div>
        ))}
      </div>

      <Card>
        <CardContent className="flex flex-col items-start justify-between gap-3 p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-bold text-ink-900">Storefront checkout</h3>
            <p className="text-xs text-ink-500">
              At checkout, buyers can pick any connected channel. Their order is sent pre-typed.
            </p>
          </div>
          <a href={`/${initial.storeSlug}`} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" rightIcon={<ExternalLink className="h-3.5 w-3.5" />}>
              Open my store
            </Button>
          </a>
        </CardContent>
      </Card>
    </div>
  );
}

function ChannelCard({
  spec,
  value,
  onChange,
  onSave,
  onDisconnect,
  busy,
}: {
  spec: ChannelSpec;
  value: string;
  onChange: (v: string) => void;
  onSave: () => void;
  onDisconnect: () => void;
  busy: boolean;
}) {
  const [showSetup, setShowSetup] = React.useState(false);
  const connected = !!value && !!value.trim();
  const validationErr = value && spec.validate(value);
  const testUrl = connected && !validationErr ? spec.livePreviewUrl?.(spec.normalize(value)) : null;

  return (
    <Card
      className={cn(
        "relative overflow-hidden transition-all",
        connected && "ring-1 ring-mint-300/60"
      )}
    >
      {connected && (
        <div className="absolute top-0 right-0 z-10">
          <div className="grid h-7 w-7 place-items-center rounded-bl-2xl bg-mint-500 text-white">
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </div>
        </div>
      )}
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start gap-3">
          <div className={cn("grid h-12 w-12 place-items-center rounded-2xl shadow-soft", spec.bg)}>
            <spec.Icon className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-ink-900">{spec.name}</h3>
              {connected && <Badge variant="mint">Connected</Badge>}
            </div>
            <p className="mt-0.5 text-sm leading-relaxed text-ink-500">{spec.description}</p>
          </div>
        </div>

        <div className="space-y-2">
          <Input
            leftAdornment={spec.prefix ? <span className="font-mono text-xs">{spec.prefix}</span> : undefined}
            placeholder={spec.placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
          {value && validationErr && (
            <p className="text-xs font-semibold text-red-600">{validationErr}</p>
          )}

          <button
            type="button"
            onClick={() => setShowSetup((s) => !s)}
            className="text-xs font-semibold text-ink-500 hover:text-ink-900"
          >
            {showSetup ? "Hide setup" : "How do I set this up?"}
          </button>
          {showSetup && (
            <div className="rounded-2xl bg-ink-50 p-3 text-xs text-ink-600">
              <ol className="list-decimal space-y-1 pl-4">
                {spec.setupSteps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
              {spec.helpUrl && (
                <a
                  href={spec.helpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700"
                >
                  Read the docs <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          )}
        </div>

        {testUrl && (
          <div className="flex items-center gap-2 rounded-2xl bg-mint-50 p-2 text-xs">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint-500 text-white">
              <MessageCircle className="h-3 w-3" />
            </span>
            <span className="min-w-0 flex-1 truncate font-mono text-mint-800">{testUrl}</span>
            <button
              onClick={() => {
                navigator.clipboard?.writeText(testUrl);
                toast.success("Copied");
              }}
              className="grid h-6 w-6 place-items-center rounded-md text-mint-700 hover:bg-mint-100"
              aria-label="Copy link"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
            <a href={testUrl} target="_blank" rel="noopener noreferrer" className="grid h-6 w-6 place-items-center rounded-md text-mint-700 hover:bg-mint-100">
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        <div className="flex gap-2">
          {connected ? (
            <>
              <Button variant="brand" size="sm" onClick={onSave} loading={busy} className="flex-1">
                Save changes
              </Button>
              <Button variant="outline" size="sm" onClick={onDisconnect} disabled={busy}>
                Disconnect
              </Button>
            </>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={onSave}
              loading={busy}
              className="w-full"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
            >
              Connect {spec.name}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">{label}</p>
        <p className="mt-1 truncate text-base font-extrabold text-ink-900">{value}</p>
      </CardContent>
    </Card>
  );
}
