"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Check,
  Phone,
  MessageCircle,
  Truck,
  PackageCheck,
  Printer,
  Receipt,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Dropdown, DropdownItem } from "@/components/ui/dropdown";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { DemoOrder } from "@/lib/demo/data";

const statuses = [
  { key: "pending", label: "New" },
  { key: "confirmed", label: "Confirmed" },
  { key: "preparing", label: "Preparing" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
] as const;

const statusVariant: Record<string, "brand" | "mint" | "butter" | "info" | "default" | "success"> = {
  pending: "butter",
  confirmed: "info",
  preparing: "brand",
  shipped: "mint",
  delivered: "success",
  cancelled: "default",
};

export function OrderDetail({ order }: { order: DemoOrder }) {
  const [status, setStatus] = React.useState<DemoOrder["status"]>(order.status);
  const idx = statuses.findIndex((s) => s.key === status);
  const itemTotal = order.items.reduce((s, i) => s + i.price * i.quantity, 0);

  function advance() {
    const next = statuses[idx + 1];
    if (next) {
      setStatus(next.key);
      toast.success(`Order moved to ${next.label}`);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-3xl font-black tracking-tight text-ink-900">
              {order.orderNumber}
            </h1>
            <Badge variant={statusVariant[status]} className="px-2.5 py-1 text-xs">
              {statuses.find((s) => s.key === status)?.label ?? status}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-ink-500">
            Placed {formatDate(order.createdAt, { hour: "numeric", minute: "numeric" })}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" leftIcon={<Printer className="h-3.5 w-3.5" />}>
            Print
          </Button>
          <Button variant="outline" size="sm" leftIcon={<Receipt className="h-3.5 w-3.5" />}>
            Invoice
          </Button>
          <Dropdown
            trigger={<Button variant="outline" size="sm">More</Button>}
          >
            <DropdownItem>Mark as paid</DropdownItem>
            <DropdownItem>Send tracking</DropdownItem>
            <DropdownItem>Refund</DropdownItem>
            <DropdownItem destructive>Cancel order</DropdownItem>
          </Dropdown>
        </div>
      </div>

      {status !== "cancelled" && (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 overflow-x-auto pr-4">
                {statuses.map((s, i) => {
                  const done = i <= idx;
                  const current = i === idx;
                  return (
                    <React.Fragment key={s.key}>
                      <div className="flex shrink-0 items-center gap-2">
                        <motion.span
                          initial={false}
                          animate={{
                            scale: current ? [1, 1.15, 1] : 1,
                          }}
                          transition={{ duration: 0.4 }}
                          className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold transition ${
                            done
                              ? "bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-pop"
                              : "bg-ink-100 text-ink-500"
                          }`}
                        >
                          {done ? <Check className="h-4 w-4" strokeWidth={3} /> : i + 1}
                        </motion.span>
                        <span className={`text-xs font-bold ${done ? "text-ink-900" : "text-ink-400"}`}>
                          {s.label}
                        </span>
                      </div>
                      {i < statuses.length - 1 && (
                        <div className={`h-0.5 w-8 shrink-0 rounded-full ${i < idx ? "bg-brand-500" : "bg-ink-200"}`} />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
              {idx < statuses.length - 1 && (
                <Button
                  variant="brand"
                  size="sm"
                  onClick={advance}
                  leftIcon={
                    statuses[idx + 1].key === "shipped" ? (
                      <Truck className="h-3.5 w-3.5" />
                    ) : statuses[idx + 1].key === "delivered" ? (
                      <PackageCheck className="h-3.5 w-3.5" />
                    ) : (
                      <Check className="h-3.5 w-3.5" />
                    )
                  }
                >
                  Mark as {statuses[idx + 1].label}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {order.items.map((it, i) => (
              <div key={i} className="flex items-center gap-3 rounded-2xl border border-ink-100 p-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink-100 text-2xl">
                  {it.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-ink-900">{it.name}</p>
                  <p className="text-xs text-ink-500">{formatCurrency(it.price)} each</p>
                </div>
                <span className="rounded-full bg-ink-100 px-2.5 py-1 text-xs font-bold text-ink-700">
                  × {it.quantity}
                </span>
                <span className="w-20 text-right text-sm font-bold text-ink-900">
                  {formatCurrency(it.price * it.quantity)}
                </span>
              </div>
            ))}
          </CardContent>
          <div className="space-y-1.5 border-t border-ink-100 px-6 py-5 text-sm">
            <div className="flex justify-between text-ink-600">
              <span>Subtotal</span>
              <span>{formatCurrency(itemTotal)}</span>
            </div>
            <div className="flex justify-between text-ink-600">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="mt-3 flex justify-between border-t border-ink-100 pt-3 text-base font-extrabold text-ink-900">
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Customer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar name={order.customerName} size="lg" />
                <div>
                  <p className="text-sm font-bold text-ink-900">{order.customerName}</p>
                  <p className="text-xs text-ink-500">2nd order · since May 2025</p>
                </div>
              </div>
              <div className="space-y-2">
                <Button variant="mint" size="sm" className="w-full" leftIcon={<MessageCircle className="h-3.5 w-3.5" />}>
                  Message on WhatsApp
                </Button>
                <Button variant="outline" size="sm" className="w-full" leftIcon={<Phone className="h-3.5 w-3.5" />}>
                  {order.customerPhone}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Shipping</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3 rounded-2xl bg-ink-50 p-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-500" />
                <div className="text-sm">
                  <p className="font-semibold text-ink-900">{order.customerName}</p>
                  <p className="text-ink-600">
                    1234 Sunset Blvd<br />
                    Apartment 42<br />
                    Los Angeles, CA 90026
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
