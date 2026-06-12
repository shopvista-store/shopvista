import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { demoOrders } from "@/lib/demo/data";
import { OrderDetail } from "@/components/dashboard/order-detail";

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = demoOrders.find((o) => o.id === id);
  if (!order) notFound();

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
      <OrderDetail order={order} />
    </div>
  );
}
