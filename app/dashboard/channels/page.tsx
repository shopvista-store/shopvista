"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, Zap, MessageSquare, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  WhatsAppIcon,
  TelegramIcon,
  InstagramIcon,
  TikTokIcon,
  FacebookIcon,
  XIcon,
  platformBrand,
} from "@/components/icons/platforms";
import { cn } from "@/lib/utils";

type Channel = {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  bg: string;
  connected: boolean;
  metric?: { value: string; label: string };
  badge?: string;
};

const initialChannels: Channel[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    description: "Direct chat checkout. Auto-format orders into messages.",
    icon: WhatsAppIcon,
    bg: platformBrand.whatsapp.bg,
    connected: true,
    metric: { value: "64", label: "messages this week" },
    badge: "Top channel",
  },
  {
    id: "instagram",
    name: "Instagram",
    description: "Shop tag in stories. Reply-to-buy in DMs.",
    icon: InstagramIcon,
    bg: platformBrand.instagram.bg,
    connected: true,
    metric: { value: "28%", label: "of traffic" },
  },
  {
    id: "telegram",
    name: "Telegram",
    description: "Bot-powered ordering inside groups.",
    icon: TelegramIcon,
    bg: platformBrand.telegram.bg,
    connected: false,
  },
  {
    id: "tiktok",
    name: "TikTok Shop",
    description: "Link your storefront in bio + live-stream sales.",
    icon: TikTokIcon,
    bg: platformBrand.tiktok.bg,
    connected: false,
    badge: "Hot",
  },
  {
    id: "facebook",
    name: "Facebook",
    description: "Marketplace listings + page Messenger checkout.",
    icon: FacebookIcon,
    bg: platformBrand.facebook.bg,
    connected: false,
  },
  {
    id: "x",
    name: "X (Twitter)",
    description: "Drop product links in replies, track conversions.",
    icon: XIcon,
    bg: platformBrand.x.bg,
    connected: false,
  },
];

export default function ChannelsPage() {
  const [channels, setChannels] = React.useState(initialChannels);

  function toggle(id: string) {
    setChannels((cs) =>
      cs.map((c) => (c.id === id ? { ...c, connected: !c.connected } : c))
    );
  }

  const connected = channels.filter((c) => c.connected);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
          Sales channels
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Sell anywhere your customers already hang out. Connect once, manage in one inbox.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <SummaryCard
          icon={<Zap className="h-4 w-4" />}
          label="Connected"
          value={`${connected.length} / ${channels.length}`}
        />
        <SummaryCard
          icon={<MessageSquare className="h-4 w-4" />}
          label="Conversations"
          value="142"
        />
        <SummaryCard
          icon={<TrendingUp className="h-4 w-4" />}
          label="From channels"
          value="84%"
        />
      </div>

      {/* Channel grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {channels.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
          >
            <ChannelCard channel={c} onToggle={() => toggle(c.id)} />
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <Card>
        <CardContent className="flex flex-col items-start justify-between gap-3 p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-bold text-ink-900">Suggest a channel</h3>
            <p className="text-xs text-ink-500">
              Need something we don't have yet? Pinterest, Reddit, Discord, LinkedIn?
            </p>
          </div>
          <Button variant="outline" size="sm">Request</Button>
        </CardContent>
      </Card>
    </div>
  );
}

function ChannelCard({ channel, onToggle }: { channel: Channel; onToggle: () => void }) {
  const Icon = channel.icon;
  return (
    <Card className={cn(
      "relative overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-card",
      channel.connected && "ring-1 ring-mint-300/60"
    )}>
      {channel.connected && (
        <div className="absolute top-0 right-0 z-10">
          <div className="grid h-7 w-7 place-items-center rounded-bl-2xl bg-mint-500 text-white">
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </div>
        </div>
      )}
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className={cn("grid h-12 w-12 place-items-center rounded-2xl shadow-soft", channel.bg)}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="flex flex-col items-end gap-1">
            {channel.badge && (
              <Badge variant={channel.badge === "Hot" ? "danger" : "brand"}>{channel.badge}</Badge>
            )}
            <Switch checked={channel.connected} onCheckedChange={onToggle} />
          </div>
        </div>
        <div>
          <h3 className="text-base font-bold text-ink-900">{channel.name}</h3>
          <p className="mt-0.5 text-sm leading-relaxed text-ink-500">{channel.description}</p>
        </div>
        {channel.connected && channel.metric && (
          <div className="flex items-baseline justify-between rounded-2xl bg-ink-50 px-3 py-2.5">
            <span className="text-xs font-semibold text-ink-500">{channel.metric.label}</span>
            <span className="text-base font-extrabold tabular-nums text-ink-900">
              {channel.metric.value}
            </span>
          </div>
        )}
        <Button
          variant={channel.connected ? "outline" : "primary"}
          size="sm"
          className="w-full"
          rightIcon={!channel.connected ? <ArrowRight className="h-3.5 w-3.5" /> : undefined}
          onClick={onToggle}
        >
          {channel.connected ? "Manage" : "Connect"}
        </Button>
      </CardContent>
    </Card>
  );
}

function SummaryCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-4">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-100 text-ink-700">{icon}</span>
        <div>
          <p className="text-xs font-semibold text-ink-500">{label}</p>
          <p className="font-display text-xl font-black text-ink-900">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
