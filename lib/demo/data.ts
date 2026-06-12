// Demo data — used when Supabase isn't configured.
// Lets the entire UI be clickable for screenshots and dev work.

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
  currency: string;
  whatsappNumber: string;
  telegramHandle?: string;
  instagramHandle?: string;
  tiktokHandle?: string;
  facebookHandle?: string;
  published: boolean;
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

export const demoStores: DemoStore[] = [
  {
    id: "store_sugar",
    slug: "sugarcloud",
    name: "Sugar Cloud Bakery",
    description: "Tiny-batch pastries, dropped daily by 9am.",
    emoji: "🧁",
    themeColor: "#f43f6f",
    coverGradient: "from-brand-300 via-brand-400 to-brand-600",
    currency: "USD",
    whatsappNumber: "+15551234567",
    telegramHandle: "sugarcloud",
    instagramHandle: "sugarcloud",
    tiktokHandle: "sugarcloud",
    facebookHandle: "sugarcloud",
    published: true,
  },
];

export const demoCategories: DemoCategory[] = [
  { id: "cat_drops", storeId: "store_sugar", name: "Today's drops", slug: "drops" },
  { id: "cat_cookies", storeId: "store_sugar", name: "Cookies", slug: "cookies" },
  { id: "cat_drinks", storeId: "store_sugar", name: "Drinks", slug: "drinks" },
  { id: "cat_bundles", storeId: "store_sugar", name: "Bundles", slug: "bundles" },
];

export const demoProducts: DemoProduct[] = [
  {
    id: "p1",
    storeId: "store_sugar",
    categoryId: "cat_drops",
    name: "Matcha Cloud Latte",
    description: "Stone-ground ceremonial matcha, oat milk, vanilla cloud foam. Iced or hot.",
    price: 6.5,
    emoji: "🍵",
    gradient: "from-mint-200 to-mint-400",
    stock: 24,
    active: true,
    createdAt: "2026-05-28T08:00:00Z",
  },
  {
    id: "p2",
    storeId: "store_sugar",
    categoryId: "cat_drops",
    name: "Strawberry Mochi",
    description: "Pillowy mochi wrapped around fresh strawberry & sweet red bean.",
    price: 4.0,
    compareAtPrice: 5.0,
    emoji: "🍓",
    gradient: "from-brand-200 to-brand-400",
    stock: 12,
    active: true,
    createdAt: "2026-05-28T08:00:00Z",
  },
  {
    id: "p3",
    storeId: "store_sugar",
    categoryId: "cat_cookies",
    name: "Brown Butter Cookie",
    description: "Browned French butter, dark chocolate chunks, Maldon salt. Always warm.",
    price: 3.5,
    emoji: "🍪",
    gradient: "from-butter-200 to-butter-400",
    stock: 30,
    active: true,
    createdAt: "2026-05-27T08:00:00Z",
  },
  {
    id: "p4",
    storeId: "store_sugar",
    categoryId: "cat_drinks",
    name: "Cold Brew Float",
    description: "24-hour cold brew, vanilla bean gelato, a flick of Maldon.",
    price: 5.5,
    emoji: "🧋",
    gradient: "from-purple-200 to-purple-400",
    stock: 8,
    active: true,
    createdAt: "2026-05-26T08:00:00Z",
  },
  {
    id: "p5",
    storeId: "store_sugar",
    categoryId: "cat_cookies",
    name: "Salted Espresso Cookie",
    description: "Stone-cold espresso, dark chocolate, a hit of flake salt.",
    price: 3.75,
    emoji: "☕",
    gradient: "from-orange-200 to-orange-400",
    stock: 18,
    active: true,
    createdAt: "2026-05-25T08:00:00Z",
  },
  {
    id: "p6",
    storeId: "store_sugar",
    categoryId: "cat_bundles",
    name: "The Whole Cloud (12-pack)",
    description: "One of each cookie. Best shared. Or not.",
    price: 32.0,
    compareAtPrice: 42.0,
    emoji: "📦",
    gradient: "from-rose-200 to-rose-400",
    stock: 5,
    active: true,
    createdAt: "2026-05-24T08:00:00Z",
  },
  {
    id: "p7",
    storeId: "store_sugar",
    categoryId: "cat_drinks",
    name: "Yuzu Sparkling",
    description: "Yuzu juice, sparkling water, a sprig of rosemary.",
    price: 4.5,
    emoji: "🍋",
    gradient: "from-butter-200 to-mint-300",
    stock: 14,
    active: true,
    createdAt: "2026-05-23T08:00:00Z",
  },
  {
    id: "p8",
    storeId: "store_sugar",
    categoryId: "cat_drops",
    name: "Tiramisu Slice",
    description: "Mascarpone, espresso-soaked savoiardi, cocoa snow.",
    price: 7.5,
    emoji: "🍰",
    gradient: "from-amber-200 to-orange-400",
    stock: 6,
    active: true,
    createdAt: "2026-05-22T08:00:00Z",
  },
];

export const demoOrders: DemoOrder[] = [
  {
    id: "o1",
    storeId: "store_sugar",
    orderNumber: "#1042",
    customerName: "Mia Tran",
    customerPhone: "+15554567890",
    total: 18.5,
    status: "pending",
    items: [
      { name: "Matcha Cloud Latte", quantity: 2, price: 6.5, emoji: "🍵" },
      { name: "Strawberry Mochi", quantity: 1, price: 4.0, emoji: "🍓" },
      { name: "Brown Butter Cookie", quantity: 1, price: 3.5, emoji: "🍪" },
    ],
    createdAt: "2026-05-29T07:42:00Z",
  },
  {
    id: "o2",
    storeId: "store_sugar",
    orderNumber: "#1041",
    customerName: "Diego Ramos",
    customerPhone: "+15559876543",
    total: 32.0,
    status: "confirmed",
    items: [{ name: "The Whole Cloud (12-pack)", quantity: 1, price: 32.0, emoji: "📦" }],
    createdAt: "2026-05-29T07:12:00Z",
  },
  {
    id: "o3",
    storeId: "store_sugar",
    orderNumber: "#1040",
    customerName: "Anna Kovač",
    customerPhone: "+15552345678",
    total: 11.5,
    status: "preparing",
    items: [
      { name: "Cold Brew Float", quantity: 1, price: 5.5, emoji: "🧋" },
      { name: "Brown Butter Cookie", quantity: 1, price: 3.5, emoji: "🍪" },
      { name: "Yuzu Sparkling", quantity: 1, price: 2.5, emoji: "🍋" },
    ],
    createdAt: "2026-05-29T06:21:00Z",
  },
  {
    id: "o4",
    storeId: "store_sugar",
    orderNumber: "#1039",
    customerName: "Owen Sato",
    customerPhone: "+15558765432",
    total: 22.5,
    status: "shipped",
    items: [
      { name: "Tiramisu Slice", quantity: 3, price: 7.5, emoji: "🍰" },
    ],
    createdAt: "2026-05-28T14:30:00Z",
  },
  {
    id: "o5",
    storeId: "store_sugar",
    orderNumber: "#1038",
    customerName: "Selin Kaya",
    customerPhone: "+15554321098",
    total: 8.0,
    status: "delivered",
    items: [
      { name: "Strawberry Mochi", quantity: 2, price: 4.0, emoji: "🍓" },
    ],
    createdAt: "2026-05-28T10:15:00Z",
  },
  {
    id: "o6",
    storeId: "store_sugar",
    orderNumber: "#1037",
    customerName: "Jordan Park",
    customerPhone: "+15551112222",
    total: 13.0,
    status: "delivered",
    items: [
      { name: "Salted Espresso Cookie", quantity: 2, price: 3.75, emoji: "☕" },
      { name: "Cold Brew Float", quantity: 1, price: 5.5, emoji: "🧋" },
    ],
    createdAt: "2026-05-27T09:00:00Z",
  },
  {
    id: "o7",
    storeId: "store_sugar",
    orderNumber: "#1036",
    customerName: "Priya Shah",
    customerPhone: "+15553334444",
    total: 19.0,
    status: "cancelled",
    items: [
      { name: "Matcha Cloud Latte", quantity: 3, price: 6.5, emoji: "🍵" },
    ],
    createdAt: "2026-05-26T15:45:00Z",
  },
];

// Sales by day, last 14 days
export const demoSalesSeries = Array.from({ length: 14 }).map((_, i) => {
  const seed = (i * 31 + 7) % 100;
  return {
    day: new Date(Date.now() - (13 - i) * 86400000).toISOString().slice(0, 10),
    revenue: 80 + ((seed * 11) % 220),
    orders: 4 + (seed % 14),
  };
});

export const demoStats = {
  revenue: demoSalesSeries.reduce((s, d) => s + d.revenue, 0),
  orders: demoSalesSeries.reduce((s, d) => s + d.orders, 0),
  customers: 187,
  conversion: 4.2,
};
