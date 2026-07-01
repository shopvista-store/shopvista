// Type definitions for store, product, category, and order shapes.
// (The names start with "Demo" for historical reasons — they're the real shapes
// used everywhere in the app, regardless of data source.)

export type DemoStore = {
  id: string;
  slug: string;
  name: string;
  description: string;
  emoji: string;
  themeColor: string;
  coverGradient: string;
  coverImage?: string;
  coverVideo?: string;
  logoUrl?: string;
  currency: string;
  whatsappNumber: string;
  telegramHandle?: string;
  instagramHandle?: string;
  tiktokHandle?: string;
  facebookHandle?: string;
  published: boolean;
  about?: string;
  hours?: string;
  address?: string;
  theme?: Record<string, unknown>;
};

export type DemoCategory = { id: string; storeId: string; name: string; slug: string };

export type DemoProduct = {
  id: string;
  storeId: string;
  categoryId: string | null;
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  emoji: string;
  gradient: string;
  stock: number | null;
  active: boolean;
  createdAt: string;
};

export type DemoOrder = {
  id: string;
  storeId: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  total: number;
  status: "pending" | "confirmed" | "preparing" | "shipped" | "delivered" | "cancelled";
  items: { name: string; quantity: number; price: number; emoji: string }[];
  createdAt: string;
};

// Empty in production — every reader now hits Supabase via lib/data.ts.
export const demoStores: DemoStore[] = [];
export const demoCategories: DemoCategory[] = [];
export const demoProducts: DemoProduct[] = [];
export const demoOrders: DemoOrder[] = [];
export const demoSalesSeries: { day: string; revenue: number; orders: number }[] = [];
export const demoStats = { revenue: 0, orders: 0, customers: 0, conversion: 0 };
