import { TrendingUp, ShoppingBag, Users, Eye, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { demoSalesSeries, demoProducts, demoStats } from "@/lib/demo/data";
import { formatCurrency } from "@/lib/utils";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
          Analytics
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          What's working, what's not, and where to focus.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          { label: "Revenue", value: formatCurrency(demoStats.revenue), icon: DollarSign, delta: "+12.4%" },
          { label: "Orders", value: demoStats.orders, icon: ShoppingBag, delta: "+8.1%" },
          { label: "Visitors", value: "2,340", icon: Eye, delta: "+18.0%" },
          { label: "Customers", value: demoStats.customers, icon: Users, delta: "+24" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="space-y-1 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-ink-500">
                  {s.label}
                </span>
                <s.icon className="h-4 w-4 text-ink-400" />
              </div>
              <div className="font-display text-2xl font-black sm:text-3xl">{s.value}</div>
              <Badge variant="mint">
                <TrendingUp className="h-3 w-3" /> {s.delta}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Revenue trend</CardTitle>
        </CardHeader>
        <CardContent>
          <RevenueChart data={demoSalesSeries} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top products</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {demoProducts.slice(0, 6).map((p, i) => (
              <div key={p.id} className="flex items-center gap-3 rounded-2xl border border-ink-100 p-3">
                <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${p.gradient} text-xl`}>
                  {p.emoji}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-bold text-ink-900">{p.name}</p>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-ink-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600"
                      style={{ width: `${100 - i * 14}%` }}
                    />
                  </div>
                </div>
                <span className="text-sm font-bold text-ink-900">{42 - i * 6}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Traffic sources</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              ["💬", "WhatsApp", "42%", "from-mint-400 to-mint-600"],
              ["📷", "Instagram", "28%", "from-brand-400 to-brand-600"],
              ["✈️", "Telegram", "14%", "from-sky-400 to-sky-600"],
              ["🔗", "Direct", "11%", "from-butter-400 to-butter-600"],
              ["🌐", "Google", "5%", "from-purple-400 to-purple-600"],
            ].map(([emoji, name, pct, gradient]) => (
              <div key={name as string} className="flex items-center gap-3">
                <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${gradient} text-xl`}>
                  {emoji}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-ink-900">{name}</p>
                    <p className="text-sm font-bold text-ink-700">{pct}</p>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-ink-100">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
                      style={{ width: pct as string }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
