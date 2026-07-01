import Link from "next/link";
import { redirect } from "next/navigation";
import { ExternalLink, MessageCircle, ShoppingBag, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import {
  WhatsAppIcon,
  TelegramIcon,
  InstagramIcon,
  FacebookIcon,
  platformBrand,
} from "@/components/icons/platforms";
import { getMyStoreServer, getMyOrders } from "@/lib/seller-data";
import { formatRelativeTime, formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const store = await getMyStoreServer();
  if (!store) redirect("/onboarding");
  const orders = (await getMyOrders(store.id)).slice(0, 20);

  const channels: {
    id: string;
    name: string;
    Icon: React.ComponentType<{ className?: string }>;
    bg: string;
    connected: boolean;
    inboxUrl: string | null;
    setupHref?: string;
    hint: string;
  }[] = [
    {
      id: "whatsapp",
      name: "WhatsApp",
      Icon: WhatsAppIcon,
      bg: platformBrand.whatsapp.bg,
      connected: !!store.whatsappNumber,
      inboxUrl: store.whatsappNumber ? "https://web.whatsapp.com/" : null,
      hint: store.whatsappNumber
        ? "Orders arrive here as chats. Open the WhatsApp web app to reply."
        : "Connect your WhatsApp number in Channels first.",
    },
    {
      id: "instagram",
      name: "Instagram",
      Icon: InstagramIcon,
      bg: platformBrand.instagram.bg,
      connected: !!store.instagramHandle,
      inboxUrl: store.instagramHandle ? "https://www.instagram.com/direct/inbox/" : null,
      hint: store.instagramHandle
        ? "Buyers DM you the pre-copied order text. Reply in the Instagram inbox."
        : "Connect your Instagram handle in Channels.",
    },
    {
      id: "facebook",
      name: "Facebook Messenger",
      Icon: FacebookIcon,
      bg: platformBrand.facebook.bg,
      connected: !!store.facebookHandle,
      inboxUrl: store.facebookHandle
        ? `https://www.facebook.com/messages/t/${store.facebookHandle}`
        : null,
      hint: store.facebookHandle
        ? "Orders open a Messenger chat pre-filled. Reply on facebook.com."
        : "Connect your Facebook Page in Channels.",
    },
    {
      id: "telegram",
      name: "Telegram",
      Icon: TelegramIcon,
      bg: platformBrand.telegram.bg,
      connected: !!store.telegramHandle,
      inboxUrl: store.telegramHandle ? "https://web.telegram.org/" : null,
      hint: store.telegramHandle
        ? "Reply from Telegram Web or the Telegram app on any device."
        : "Add a Telegram handle in Channels.",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
          Messages
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Where to reply — plus every order the storefront has sent you.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-brand-100 bg-brand-50/50 p-3 text-sm text-brand-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Your buyers chat with you inside their favorite app. ohp doesn't proxy
          messages — that keeps things fast, private, and free. Reply from each
          channel's own inbox.
        </p>
      </div>

      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-ink-500">Your inboxes</h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {channels.map((c) => (
            <Card key={c.id}>
              <CardContent className="flex items-center gap-3 p-4">
                <div className={`grid h-11 w-11 place-items-center rounded-2xl shadow-soft ${c.bg}`}>
                  <c.Icon className="h-5 w-5 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-ink-900">{c.name}</p>
                    {c.connected ? (
                      <Badge variant="mint">Connected</Badge>
                    ) : (
                      <Badge variant="default">Not connected</Badge>
                    )}
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-xs text-ink-500">{c.hint}</p>
                </div>
                {c.connected && c.inboxUrl ? (
                  <a href={c.inboxUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" rightIcon={<ExternalLink className="h-3.5 w-3.5" />}>
                      Open
                    </Button>
                  </a>
                ) : (
                  <Link href="/dashboard/channels">
                    <Button variant="brand" size="sm">Set up</Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            Orders waiting for a reply
          </CardTitle>
          <p className="mt-1 text-sm text-ink-500">
            Every checkout sends the customer a chat with their order pre-typed.
            Follow up here.
          </p>
        </CardHeader>
        <CardContent className="p-0">
          {orders.length === 0 ? (
            <EmptyState
              icon={<ShoppingBag className="h-7 w-7" />}
              title="No orders yet"
              description="When someone checks out on your storefront, the order shows up here so you can follow up."
            />
          ) : (
            <div className="divide-y divide-ink-100">
              {orders.map((o) => {
                const waUrl = o.customerPhone && o.customerPhone !== "—"
                  ? `https://wa.me/${o.customerPhone.replace(/\D/g, "")}?text=${encodeURIComponent(
                      `Hi ${o.customerName.split(" ")[0]}! Thanks for order ${o.orderNumber} — `
                    )}`
                  : null;
                return (
                  <div key={o.id} className="flex items-center gap-3 px-5 py-3">
                    <Avatar name={o.customerName} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-ink-900">
                        {o.customerName}
                      </p>
                      <p className="truncate text-xs text-ink-500">
                        {o.orderNumber} · {formatRelativeTime(o.createdAt)} · {o.items.length} item{o.items.length === 1 ? "" : "s"}
                      </p>
                    </div>
                    <span className="hidden text-sm font-bold text-ink-900 sm:inline">
                      {formatCurrency(o.total, o.currency)}
                    </span>
                    {waUrl && (
                      <a href={waUrl} target="_blank" rel="noopener noreferrer">
                        <Button variant="mint" size="sm" leftIcon={<MessageCircle className="h-3.5 w-3.5" />}>
                          WhatsApp
                        </Button>
                      </a>
                    )}
                    <Link href={`/dashboard/orders/${o.id}`}>
                      <Button variant="outline" size="sm">View</Button>
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
