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
import { setOrderStatus } from "@/app/dashboard/actions";

const statuses = [
  { key: "pending", label: "New" },
  { key: "confirmed", label: "Confirmed" },
  { key: "preparing", label: "Preparing" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
] as const;

type StatusKey = (typeof statuses)[number]["key"] | "cancelled";

const statusVariant: Record<string, "brand" | "mint" | "butter" | "info" | "default" | "success"> = {
  pending: "butter",
  confirmed: "info",
  preparing: "brand",
  shipped: "mint",
  delivered: "success",
  cancelled: "default",
};

export interface OrderDetailInput {
  id: string;
  storeSlug: string;
  storeId: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  address: string;
  city: string;
  zip: string;
  notes?: string;
  items: { productId?: string; name: string; price: number; quantity: number; emoji?: string }[];
  subtotal: number;
  shippingFee: number;
  total: number;
  currency: string;
  status: StatusKey;
  createdAt: string;
}

export function OrderDetail({ order }: { order: OrderDetailInput }) {
  const [status, setStatusState] = React.useState<StatusKey>(order.status);
  const [pending, setPending] = React.useState(false);
  const idx = statuses.findIndex((s) => s.key === status);
  const itemTotal = order.items.reduce((s, i) => s + i.price * i.quantity, 0);

  async function update(next: StatusKey, label: string) {
    setPending(true);
    const res = await setOrderStatus(order.id, next);
    setPending(false);
    if ("error" in res && res.error) {
      toast.error(res.error);
      return;
    }
    setStatusState(next);
    toast.success(`Order moved to ${label}`);
  }

  function advance() {
    const next = statuses[idx + 1];
    if (next) update(next.key, next.label);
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
          <Dropdown trigger={<Button variant="outline" size="sm">More</Button>}>
            <DropdownItem onClick={() => update("cancelled", "Cancelled")} destructive>
              Cancel order
            </DropdownItem>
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
                          animate={{ scale: current ? [1, 1.15, 1] : 1 }}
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
                  loading={pending}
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
                  {it.emoji || "📦"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-ink-900">{it.name}</p>
                  <p className="text-xs text-ink-500">{formatCurrency(it.price, order.currency)} each</p>
                </div>
                <span className="rounded-full bg-ink-100 px-2.5 py-1 text-xs font-bold text-ink-700">
                  × {it.quantity}
                </span>
                <span className="w-20 text-right text-sm font-bold text-ink-900">
                  {formatCurrency(it.price * it.quantity, order.currency)}
                </span>
              </div>
            ))}
          </CardContent>
          <div className="space-y-1.5 border-t border-ink-100 px-6 py-5 text-sm">
            <div className="flex justify-between text-ink-600">
              <span>Subtotal</span>
              <span>{formatCurrency(itemTotal, order.currency)}</span>
            </div>
            <div className="flex justify-between text-ink-600">
              <span>Shipping</span>
              <span>{order.shippingFee === 0 ? "Free" : formatCurrency(order.shippingFee, order.currency)}</span>
            </div>
            <div className="mt-3 flex justify-between border-t border-ink-100 pt-3 text-base font-extrabold text-ink-900">
              <span>Total</span>
              <span>{formatCurrency(order.total, order.currency)}</span>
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
                  <p className="text-xs text-ink-500">Order {order.orderNumber}</p>
                </div>
              </div>
              <div className="space-y-2">
                {order.customerPhone && order.customerPhone !== "—" && (
                  <>
                    <a
                      href={`https://wa.me/${order.customerPhone.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="mint" size="sm" className="w-full" leftIcon={<MessageCircle className="h-3.5 w-3.5" />}>
                        Message on WhatsApp
                      </Button>
                    </a>
                    <a href={`tel:${order.customerPhone}`}>
                      <Button variant="outline" size="sm" className="w-full" leftIcon={<Phone className="h-3.5 w-3.5" />}>
                        {order.customerPhone}
                      </Button>
                    </a>
                  </>
                )}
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
                    {order.address || "—"}<br />
                    {order.city}{order.zip ? `, ${order.zip}` : ""}
                  </p>
                  {order.notes && (
                    <p className="mt-2 italic text-ink-500">&ldquo;{order.notes}&rdquo;</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
