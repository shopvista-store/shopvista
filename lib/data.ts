import "server-only";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  demoStores,
  demoProducts,
  demoCategories,
  type DemoStore,
  type DemoProduct,
  type DemoCategory,
} from "@/lib/demo/data";

/**
 * Single data-access layer for the storefront + orders.
 * Uses Supabase when configured; otherwise serves the demo data so the app
 * still runs locally with zero setup. Components consume the same shapes
 * (DemoStore / DemoProduct / DemoCategory) either way.
 */

const FALLBACK_GRADIENT = "from-brand-300 to-brand-600";

export async function getStoreBySlug(slug: string): Promise<DemoStore | null> {
  if (!isSupabaseConfigured()) {
    return demoStores.find((s) => s.slug === slug) ?? null;
  }
  // Cast to loose typing: our minimal Database type doesn't model every column.
  const supabase = (await createClient()) as unknown as {
    from: (t: string) => any;
  };
  const { data, error } = await supabase
    .from("stores")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error || !data) return null;
  return mapStore(data);
}

export async function getStoreProducts(storeId: string): Promise<DemoProduct[]> {
  if (!isSupabaseConfigured()) {
    return demoProducts.filter((p) => p.storeId === storeId && p.active);
  }
  // Cast to loose typing: our minimal Database type doesn't model every column.
  const supabase = (await createClient()) as unknown as {
    from: (t: string) => any;
  };
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("store_id", storeId)
    .eq("active", true)
    .order("position", { ascending: true });
  if (error || !data) return [];
  return data.map(mapProduct);
}

export async function getStoreCategories(storeId: string): Promise<DemoCategory[]> {
  if (!isSupabaseConfigured()) {
    return demoCategories.filter((c) => c.storeId === storeId);
  }
  // Cast to loose typing: our minimal Database type doesn't model every column.
  const supabase = (await createClient()) as unknown as {
    from: (t: string) => any;
  };
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("store_id", storeId)
    .order("position", { ascending: true });
  if (error || !data) return [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return data.map((c: any) => ({ id: c.id, storeId: c.store_id, name: c.name, slug: c.slug }));
}

export interface NewOrderInput {
  storeId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  shippingAddress?: Record<string, unknown>;
  items: { productId?: string; name: string; price: number; quantity: number; imageUrl?: string }[];
  subtotal: number;
  shippingFee: number;
  total: number;
  currency: string;
  paymentMethod?: string;
  notes?: string;
}

export async function createOrder(input: NewOrderInput): Promise<{ id: string; orderNumber: string } | null> {
  if (!isSupabaseConfigured()) {
    // Demo mode — pretend success with a random order number.
    return { id: `demo_${Date.now()}`, orderNumber: `#${1043 + Math.floor(Math.random() * 900)}` };
  }
  // Cast to loose typing: our minimal Database type doesn't model every column.
  const supabase = (await createClient()) as unknown as {
    from: (t: string) => any;
  };
  const { data: order, error } = await supabase
    .from("orders")
    .insert({
      store_id: input.storeId,
      customer_name: input.customerName,
      customer_phone: input.customerPhone,
      customer_email: input.customerEmail ?? null,
      shipping_address: input.shippingAddress ?? null,
      subtotal: input.subtotal,
      shipping_fee: input.shippingFee,
      total: input.total,
      currency: input.currency,
      payment_method: input.paymentMethod ?? null,
      notes: input.notes ?? null,
    })
    .select("id, order_number")
    .single();
  if (error || !order) return null;

  await supabase.from("order_items").insert(
    input.items.map((it) => ({
      order_id: order.id,
      product_id: it.productId ?? null,
      name: it.name,
      price: it.price,
      quantity: it.quantity,
      image_url: it.imageUrl ?? null,
    }))
  );

  return { id: order.id, orderNumber: order.order_number };
}

/* ---------- row → app shape mappers ---------- */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapStore(r: any): DemoStore {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    description: r.description ?? "",
    emoji: r.emoji ?? "🛍️",
    themeColor: r.theme_color ?? "#12b76a",
    coverGradient: r.cover_gradient ?? FALLBACK_GRADIENT,
    coverImage: r.cover_url ?? undefined,
    currency: r.currency ?? "USD",
    whatsappNumber: r.whatsapp_number ?? "",
    telegramHandle: r.telegram_handle ?? undefined,
    instagramHandle: r.instagram_handle ?? undefined,
    published: r.published,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapProduct(r: any): DemoProduct {
  return {
    id: r.id,
    storeId: r.store_id,
    categoryId: r.category_id ?? null,
    name: r.name,
    description: r.description ?? "",
    price: Number(r.price),
    compareAtPrice: r.compare_at_price ? Number(r.compare_at_price) : undefined,
    emoji: r.emoji ?? "📦",
    gradient: r.gradient ?? FALLBACK_GRADIENT,
    stock: r.stock,
    active: r.active,
    createdAt: r.created_at,
  };
}
