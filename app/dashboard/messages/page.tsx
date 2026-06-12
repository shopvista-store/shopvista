"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Search, Send, Paperclip, Smile, ArrowLeft, Star, Phone, MoreHorizontal } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { demoConversations, type DemoConversation } from "@/lib/demo/messages";
import {
  WhatsAppIcon,
  TelegramIcon,
  InstagramIcon,
  TikTokIcon,
  FacebookIcon,
  platformBrand,
} from "@/components/icons/platforms";
import { cn, formatRelativeTime } from "@/lib/utils";
import { toast } from "sonner";

const channelMeta: Record<string, { icon: React.ComponentType<{ className?: string }>; bg: string; label: string }> = {
  whatsapp: { icon: WhatsAppIcon, bg: platformBrand.whatsapp.bg, label: "WhatsApp" },
  telegram: { icon: TelegramIcon, bg: platformBrand.telegram.bg, label: "Telegram" },
  instagram: { icon: InstagramIcon, bg: platformBrand.instagram.bg, label: "Instagram" },
  tiktok: { icon: TikTokIcon, bg: platformBrand.tiktok.bg, label: "TikTok" },
  facebook: { icon: FacebookIcon, bg: platformBrand.facebook.bg, label: "Facebook" },
};

const quickReplies = ["Thanks!", "We'll get on it 🙏", "Sending the invoice now", "What's your address?"];

export default function MessagesPage() {
  const [activeId, setActiveId] = React.useState<string | null>("c1");
  const [query, setQuery] = React.useState("");
  const [conversations, setConversations] = React.useState(demoConversations);
  const [draft, setDraft] = React.useState("");
  const [showThreadMobile, setShowThreadMobile] = React.useState(false);

  const active = conversations.find((c) => c.id === activeId) ?? null;

  const filtered = conversations.filter((c) =>
    !query ||
    c.customerName.toLowerCase().includes(query.toLowerCase()) ||
    c.messages.some((m) => m.body.toLowerCase().includes(query.toLowerCase()))
  );

  function send() {
    if (!draft.trim() || !active) return;
    setConversations((conv) =>
      conv.map((c) =>
        c.id === active.id
          ? {
              ...c,
              messages: [
                ...c.messages,
                { id: `m${Date.now()}`, fromCustomer: false, body: draft, at: new Date().toISOString() },
              ],
              lastAt: new Date().toISOString(),
              unread: 0,
            }
          : c
      )
    );
    setDraft("");
    toast.success("Sent");
  }

  function pickConv(id: string) {
    setActiveId(id);
    setShowThreadMobile(true);
    // Mark unread → 0
    setConversations((conv) =>
      conv.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
    );
  }

  const totalUnread = conversations.reduce((s, c) => s + c.unread, 0);

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
            Messages
          </h1>
          {totalUnread > 0 && <Badge variant="danger">{totalUnread} new</Badge>}
        </div>
        <p className="mt-1 text-sm text-ink-500">
          One inbox for every channel your customers reach you on.
        </p>
      </div>

      <Card className="overflow-hidden">
        <div className="grid h-[calc(100vh-14rem)] grid-cols-1 md:grid-cols-[320px_1fr]">
          {/* Conversation list */}
          <div className={cn(
            "flex flex-col border-r border-ink-100 bg-white",
            showThreadMobile && "hidden md:flex"
          )}>
            <div className="border-b border-ink-100 p-3">
              <Input
                leftAdornment={<Search className="h-4 w-4" />}
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="!h-10"
              />
            </div>
            <div className="flex-1 overflow-y-auto">
              {filtered.map((c) => (
                <ConvRow
                  key={c.id}
                  conv={c}
                  active={c.id === activeId}
                  onClick={() => pickConv(c.id)}
                />
              ))}
              {filtered.length === 0 && (
                <p className="px-4 py-8 text-center text-sm text-ink-500">No matches</p>
              )}
            </div>
          </div>

          {/* Thread */}
          <div className={cn(
            "flex flex-col bg-ink-50/40",
            !showThreadMobile && "hidden md:flex"
          )}>
            {active ? (
              <Thread
                conv={active}
                draft={draft}
                setDraft={setDraft}
                onSend={send}
                onBack={() => setShowThreadMobile(false)}
              />
            ) : (
              <div className="grid flex-1 place-items-center p-8">
                <EmptyState
                  icon={<Send className="h-7 w-7" />}
                  title="Pick a conversation"
                  description="Or wait for a new message — they'll show up here in real time."
                />
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

function ConvRow({ conv, active, onClick }: { conv: DemoConversation; active: boolean; onClick: () => void }) {
  const last = conv.messages[conv.messages.length - 1];
  const meta = channelMeta[conv.channel];
  const Icon = meta.icon;
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-start gap-3 border-b border-ink-50 p-3 text-left transition",
        active ? "bg-ink-100/70" : "hover:bg-ink-50"
      )}
    >
      <div className="relative shrink-0">
        <Avatar name={conv.customerName} size="md" />
        <span className={cn("absolute -bottom-0.5 -right-0.5 grid h-5 w-5 place-items-center rounded-full ring-2 ring-white", meta.bg)}>
          <Icon className="h-3 w-3 text-white" />
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate text-sm font-bold text-ink-900">{conv.customerName}</p>
          <span className="text-[10px] font-medium text-ink-400">{formatRelativeTime(conv.lastAt)}</span>
        </div>
        <p className={cn("mt-0.5 truncate text-xs", conv.unread > 0 ? "font-bold text-ink-900" : "text-ink-500")}>
          {last.fromCustomer ? "" : "You: "}{last.body}
        </p>
      </div>
      {conv.unread > 0 && (
        <span className="ml-1 grid h-5 min-w-5 place-items-center rounded-full bg-ink-900 px-1.5 text-[10px] font-bold text-white">
          {conv.unread}
        </span>
      )}
    </button>
  );
}

function Thread({
  conv,
  draft,
  setDraft,
  onSend,
  onBack,
}: {
  conv: DemoConversation;
  draft: string;
  setDraft: (s: string) => void;
  onSend: () => void;
  onBack: () => void;
}) {
  const meta = channelMeta[conv.channel];
  const Icon = meta.icon;
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [conv.messages.length]);

  return (
    <>
      {/* Thread header */}
      <div className="flex items-center gap-3 border-b border-ink-100 bg-white p-3">
        <button onClick={onBack} className="grid h-9 w-9 place-items-center rounded-full hover:bg-ink-100 md:hidden">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <Avatar name={conv.customerName} size="md" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-ink-900">{conv.customerName}</p>
          <div className="flex items-center gap-1.5 text-xs text-ink-500">
            <span className={cn("grid h-3.5 w-3.5 place-items-center rounded-full", meta.bg)}>
              <Icon className="h-2 w-2 text-white" />
            </span>
            <span>{meta.label}</span>
            <span className="text-ink-300">·</span>
            <span>{conv.customerPhone}</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" aria-label="Star"><Star className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon" aria-label="Call"><Phone className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon" aria-label="More"><MoreHorizontal className="h-4 w-4" /></Button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
        {conv.messages.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={cn("flex", m.fromCustomer ? "justify-start" : "justify-end")}
          >
            <div className={cn(
              "max-w-[78%] rounded-2xl px-3.5 py-2.5 text-sm",
              m.fromCustomer
                ? "bg-white text-ink-900 shadow-soft"
                : "bg-ink-950 text-white"
            )}>
              <p className="leading-relaxed">{m.body}</p>
              <p className={cn("mt-1 text-[10px]", m.fromCustomer ? "text-ink-400" : "text-white/50")}>
                {new Date(m.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick replies */}
      <div className="flex gap-2 overflow-x-auto border-t border-ink-100 bg-white px-3 py-2 no-scrollbar">
        {quickReplies.map((q) => (
          <button
            key={q}
            onClick={() => setDraft(q)}
            className="shrink-0 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-700 transition hover:border-ink-300 hover:bg-ink-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Composer */}
      <div className="flex items-end gap-2 border-t border-ink-100 bg-white p-3">
        <Button variant="ghost" size="icon" aria-label="Attach"><Paperclip className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon" aria-label="Emoji"><Smile className="h-4 w-4" /></Button>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              onSend();
            }
          }}
          rows={1}
          placeholder="Type a reply…"
          className="flex-1 resize-none rounded-2xl border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 transition focus:border-ink-400 focus:outline-none"
        />
        <Button variant="primary" size="md" onClick={onSend} disabled={!draft.trim()} rightIcon={<Send className="h-3.5 w-3.5" />}>
          Send
        </Button>
      </div>
    </>
  );
}
