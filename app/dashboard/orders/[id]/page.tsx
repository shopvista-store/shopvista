import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { OrderDetail } from "@/components/dashboard/order-detail";
import { getMyOrder } from "@/lib/seller-data";
import { EmptyState } from "@/components/ui/empty-state";

export const dynamic = "force-dynamic";

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getMyOrder(id);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/dashboard/orders"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to orders
        </Link>
      </div>
      {!order ? (
        <EmptyState
          icon={<ShoppingBag className="h-7 w-7" />}
          title="Order not found"
          description="It may have been removed."
        />
      ) : (
        <OrderDetail
          order={{
            id: order.id,
            storeSlug: "",
            storeId: order.storeId,
            orderNumber: order.orderNumber,
            customerName: order.customerName,
            customerPhone: order.customerPhone,
            customerEmail: order.customerEmail ?? undefined,
            address: order.shippingAddress?.address ?? "",
            city: order.shippingAddress?.city ?? "",
            zip: order.shippingAddress?.zip ?? "",
            notes: order.shippingAddress?.notes ?? order.notes ?? undefined,
            items: order.items.map((it) => ({
              productId: undefined,
              name: it.name,
              price: it.price,
              quantity: it.quantity,
              emoji: it.emoji,
            })),
            subtotal: order.subtotal,
            shippingFee: order.shippingFee,
            total: order.total,
            currency: order.currency,
            status: order.status,
            createdAt: order.createdAt,
          }}
        />
      )}
    </div>
  );
}
