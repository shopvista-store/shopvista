import Link from "next/link";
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
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { demoOrders, demoSalesSeries, demoStats } from "@/lib/demo/data";
import { formatCurrency, formatRelativeTime } from "@/lib/utils";

const statusStyles: Record<string, { label: string; variant: "brand" | "mint" | "butter" | "info" | "default" | "success" }> = {
  pending: { label: "New", variant: "butter" },
  confirmed: { label: "Confirmed", variant: "info" },
  preparing: { label: "Preparing", variant: "brand" },
  shipped: { label: "Shipped", variant: "mint" },
  delivered: { label: "Delivered", variant: "success" },
  cancelled: { label: "Cancelled", variant: "default" },
};

export default function DashboardPage() {
  const recent = demoOrders.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-ink-500">
            {greeting()}, Mia
          </p>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink-900 sm:text-4xl">
            Sugar Cloud · today
          </h1>
        </div>
        <Link href="/dashboard/orders">
          <Button variant="outline" size="sm" rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}>
            View all orders
          </Button>
        </Link>
      </div>

      {/* Three numbers that matter */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <BigMetric
          label="Revenue today"
          value={formatCurrency(demoStats.revenue / 14)}
          delta="+12.4%"
          icon={<DollarSign className="h-4 w-4" />}
        />
        <BigMetric
          label="New orders"
          value="9"
          delta="+3 vs yesterday"
          icon={<ShoppingBag className="h-4 w-4" />}
        />
        <BigMetric
          label="Unread messages"
          value="3"
          delta="WhatsApp · Instagram"
          icon={<MessageCircle className="h-4 w-4" />}
        />
      </div>

      {/* Revenue chart */}
      <Card>
        <CardContent className="p-5 sm:p-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-500">
                Last 14 days
              </p>
              <p className="font-display text-2xl font-black text-ink-900">
                {formatCurrency(demoStats.revenue)}
              </p>
            </div>
            <Badge variant="mint">
              <TrendingUp className="h-3 w-3" /> +12.4%
            </Badge>
          </div>
          <RevenueChart data={demoSalesSeries} />
        </CardContent>
      </Card>

      {/* Recent orders + quick actions */}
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
                <span className="text-sm font-bold text-ink-900">{formatCurrency(o.total)}</span>
                <Badge variant={statusStyles[o.status].variant}>{statusStyles[o.status].label}</Badge>
              </Link>
            ))}
          </div>
        </Card>

        <Card>
          <div className="border-b border-ink-100 px-5 py-3.5 sm:px-6">
            <h3 className="text-sm font-bold text-ink-900">Quick actions</h3>
          </div>
          <div className="space-y-1 p-3">
            <QuickAction href="/dashboard/products/new" emoji="📦" title="Add product" />
            <QuickAction href="/dashboard/messages" emoji="💬" title="Reply to messages" />
            <QuickAction href="/dashboard/channels" emoji="🔗" title="Connect a channel" />
            <QuickAction href="/dashboard/storefront" emoji="🎨" title="Edit storefront" />
          </div>
        </Card>
      </div>
    </div>
  );
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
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
