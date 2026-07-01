import Link from "next/link";
import { redirect } from "next/navigation";
import {
  TrendingUp,
  ShoppingBag,
  DollarSign,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { EmptyState } from "@/components/ui/empty-state";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { getMyStoreServer, getMyOrders } from "@/lib/seller-data";
import { formatCurrency, formatRelativeTime } from "@/lib/utils";

const statusStyles: Record<string, { label: string; variant: "brand" | "mint" | "butter" | "info" | "default" | "success" }> = {
  pending: { label: "New", variant: "butter" },
  confirmed: { label: "Confirmed", variant: "info" },
  preparing: { label: "Preparing", variant: "brand" },
  shipped: { label: "Shipped", variant: "mint" },
  delivered: { label: "Delivered", variant: "success" },
  cancelled: { label: "Cancelled", variant: "default" },
};

export const dynamic = "force-dynamic";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

function build14DaySeries(orders: { createdAt: string; total: number; status: string }[]) {
  const days = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (13 - i));
    return { day: d.toISOString().slice(0, 10), ts: d.getTime(), revenue: 0, orders: 0 };
  });
  for (const o of orders) {
    if (o.status === "cancelled") continue;
    const od = new Date(o.createdAt);
    od.setHours(0, 0, 0, 0);
    const idx = days.findIndex((d) => d.ts === od.getTime());
    if (idx >= 0) {
      days[idx].revenue += o.total;
      days[idx].orders += 1;
    }
  }
  return days.map(({ day, revenue, orders }) => ({ day, revenue, orders }));
}

export default async function DashboardPage() {
  const store = await getMyStoreServer();
  if (!store) redirect("/onboarding");

  const orders = await getMyOrders(store.id);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayRevenue = orders
    .filter((o) => new Date(o.createdAt) >= today && o.status !== "cancelled")
    .reduce((s, o) => s + o.total, 0);
  const newOrders = orders.filter((o) => o.status === "pending").length;
  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((s, o) => s + o.total, 0);

  const series = build14DaySeries(orders);
  const recent = orders.slice(0, 4);
  const seriesTotal = series.reduce((s, d) => s + d.revenue, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-ink-500">{greeting()}</p>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900 sm:text-4xl">
            {store.name} · today
          </h1>
        </div>
        <Link href="/dashboard/orders">
          <Button variant="outline" size="sm" rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}>
            View all orders
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <BigMetric
          label="Revenue today"
          value={formatCurrency(todayRevenue, store.currency)}
          delta={`${formatCurrency(totalRevenue, store.currency)} all-time`}
          icon={<DollarSign className="h-4 w-4" />}
        />
        <BigMetric
          label="New orders"
          value={String(newOrders)}
          delta={`${orders.length} total`}
          icon={<ShoppingBag className="h-4 w-4" />}
        />
        <BigMetric
          label="Channel"
          value={primaryChannel(store)}
          delta={primaryChannelDetail(store)}
          icon={<MessageCircle className="h-4 w-4" />}
        />
      </div>

      <Card>
        <CardContent className="p-5 sm:p-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-500">
                Last 14 days
              </p>
              <p className="font-display text-2xl font-black text-ink-900">
                {formatCurrency(seriesTotal, store.currency)}
              </p>
            </div>
            <Badge variant="mint">
              <TrendingUp className="h-3 w-3" /> Live data
            </Badge>
          </div>
          <RevenueChart data={series} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between border-b border-ink-100 px-5 py-3.5 sm:px-6">
            <h3 className="text-sm font-bold text-ink-900">Recent orders</h3>
            <Link href="/dashboard/orders">
              <Button variant="ghost" size="sm" rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}>
                All
              </Button>
            </Link>
          </div>
          {recent.length === 0 ? (
            <EmptyState
              icon={<ShoppingBag className="h-7 w-7" />}
              title="No orders yet"
              description="When customers check out, their orders will show up here."
            />
          ) : (
            <div className="divide-y divide-ink-100">
              {recent.map((o) => (
                <Link
                  key={o.id}
                  href={`/dashboard/orders/${o.id}`}
                  className="group flex items-center gap-3 px-5 py-3 transition hover:bg-ink-50 sm:px-6"
                >
                  <Avatar name={o.customerName} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-ink-900">{o.customerName}</p>
                    <p className="truncate text-xs text-ink-500">{o.orderNumber} · {formatRelativeTime(o.createdAt)}</p>
                  </div>
                  <span className="text-sm font-bold text-ink-900">{formatCurrency(o.total, o.currency)}</span>
                  <Badge variant={statusStyles[o.status].variant}>{statusStyles[o.status].label}</Badge>
                </Link>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="border-b border-ink-100 px-5 py-3.5 sm:px-6">
            <h3 className="text-sm font-bold text-ink-900">Quick actions</h3>
          </div>
          <div className="space-y-1 p-3">
            <QuickAction href="/dashboard/products/new" emoji="📦" title="Add product" />
            <QuickAction href="/dashboard/settings" emoji="🔗" title="Edit channels" />
            <QuickAction href="/dashboard/storefront" emoji="🎨" title="Edit storefront" />
            <QuickAction href={`/${store.slug}`} emoji="🛍️" title="View my store" />
          </div>
        </Card>
      </div>
    </div>
  );
}

function primaryChannel(s: { whatsappNumber?: string; instagramHandle?: string; facebookHandle?: string }) {
  if (s.whatsappNumber) return "WhatsApp";
  if (s.instagramHandle) return "Instagram";
  if (s.facebookHandle) return "Messenger";
  return "—";
}
function primaryChannelDetail(s: { whatsappNumber?: string; instagramHandle?: string; facebookHandle?: string }) {
  if (s.whatsappNumber) return s.whatsappNumber;
  if (s.instagramHandle) return `@${s.instagramHandle}`;
  if (s.facebookHandle) return `/${s.facebookHandle}`;
  return "Set in Settings";
}

function BigMetric({
  label,
  value,
  delta,
  icon,
}: {
  label: string;
  value: string;
  delta: string;
  icon: React.ReactNode;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-500">
            {label}
          </span>
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-ink-100 text-ink-700">
            {icon}
          </span>
        </div>
        <p className="font-display text-3xl font-black text-ink-900">{value}</p>
        <p className="mt-1 text-xs font-semibold text-mint-700">{delta}</p>
      </CardContent>
    </Card>
  );
}

function QuickAction({ href, emoji, title }: { href: string; emoji: string; title: string }) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-ink-50"
    >
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink-100 text-lg group-hover:bg-white">
        {emoji}
      </span>
      <span className="flex-1 text-sm font-semibold text-ink-900">{title}</span>
      <ArrowUpRight className="h-3.5 w-3.5 text-ink-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900" />
    </Link>
  );
}
