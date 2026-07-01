import { createClient } from "@supabase/supabase-js";
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

// Get any user
const { data: users } = await sb.auth.admin.listUsers({ page: 1, perPage: 5 });
const owner = users?.users?.[0];
if (!owner) {
  console.log("No users in Supabase.");
  process.exit(1);
}
console.log("Owner:", owner.email);

// Ensure profile exists
await sb.from("profiles").upsert({ id: owner.id, full_name: owner.email });

// Try inserting a store to see if migration is applied
const testStore = {
  owner_id: owner.id,
  name: "Sugar Cloud",
  slug: "sugar-cloud",
  description: "Tiny-batch pastries, dropped fresh daily.",
  currency: "USD",
  whatsapp_number: "+15551234567",
  instagram_handle: "sugarcloud",
  facebook_handle: "sugarcloud",
  published: true,
  emoji: "🧁",
  cover_gradient: "from-brand-300 via-brand-400 to-brand-600",
  theme_color: "#a855f7",
};

const { data: existing } = await sb.from("stores").select("id").eq("slug", "sugar-cloud").maybeSingle();
let storeId;
if (existing) {
  storeId = existing.id;
  console.log("Store already exists, updating theme only:", storeId);
} else {
  const { data: created, error } = await sb.from("stores").insert(testStore).select("id").single();
  if (error) {
    console.log("Insert failed — migration 0003 likely not applied:", error);
    process.exit(1);
  }
  storeId = created.id;
  console.log("Created store:", storeId);
  await sb.from("categories").insert({ store_id: storeId, name: "Featured", slug: "featured", position: 0 });
  await sb.from("products").insert([
    { store_id: storeId, name: "Matcha Cloud Latte", description: "Ceremonial matcha, oat milk", price: 6.5, stock: 24, emoji: "🍵", gradient: "from-mint-200 to-mint-400", active: true },
    { store_id: storeId, name: "Strawberry Mochi", description: "Fresh strawberry, sweet bean", price: 4.0, stock: 12, emoji: "🍓", gradient: "from-brand-200 to-brand-400", active: true },
    { store_id: storeId, name: "Butter Cookie", description: "Browned butter, dark chocolate", price: 3.5, stock: 30, emoji: "🍪", gradient: "from-butter-200 to-butter-400", active: true },
  ]);
}

const theme = {
  announcement: { enabled: true, text: "🎉 Free delivery on orders over $30 this week", bgColor: "#101828", fgColor: "#ffffff" },
  hero: { enabled: true, title: "Tiny-batch pastries, made fresh daily", subtitle: "Stone-ground flour, French butter, an oven that never sleeps.", ctaText: "Shop today's drop", ctaLink: "#products", align: "center" },
  header: { showRatings: true, ratingValue: 4.9, ratingCount: 284, showFollowers: true, followerText: "1.2k followers", showReplyTime: true, replyTimeText: "Replies in < 1 hour", showVerifiedBadge: true, customBadges: ["Local", "Fresh"], status: "open", statusLabel: "Open" },
  nav: { enabled: true, links: [{ label: "Menu", href: "#products" }, { label: "FAQ", href: "#faq" }] },
  layout: "grid", productsPerRow: 3,
  card: { style: "rounded", sort: "newest" },
  style: { font: "system", radiusScale: "soft" },
  trust: { enabled: true, title: "Why shop with us", items: [{ emoji: "🚚", label: "Same-day delivery" }, { emoji: "💳", label: "Cash or card" }, { emoji: "🌱", label: "Locally sourced" }, { emoji: "⭐", label: "1000+ 5-star reviews" }] },
  gallery: { enabled: true, title: "From our kitchen", images: [
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800",
    "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800",
    "https://images.unsplash.com/photo-1533326379208-5aebb2985d0d?w=800",
    "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800",
  ] },
  about: { enabled: true, title: "Our story", bullets: ["Locally sourced", "Zero waste", "Made from scratch"], founderName: "Mia Khoury", founderRole: "Founder", founderQuote: "One recipe at a time." },
  faq: { enabled: true, title: "Frequently asked", items: [
    { q: "How do I place an order?", a: "Add items to the cart and send via WhatsApp. We reply within 1 hour." },
    { q: "Do you deliver?", a: "Yes — same-day within Beirut, next-day for surrounding areas." },
  ] },
  testimonials: { enabled: true, title: "Loved by customers", items: [
    { text: "Best matcha in Beirut. I order weekly!", name: "Nour A.", role: "Achrafieh", rating: 5 },
    { text: "The cookies are so good I've become a regular.", name: "Karim R.", role: "Hamra", rating: 5 },
  ] },
  policies: { enabled: true, blocks: [
    { title: "Returns", body: "Not happy? Reply on WhatsApp within 24h and we'll make it right." },
    { title: "Shipping", body: "Same-day within Beirut. Free over $30." },
  ] },
  contact: { showContactBlock: true, phone: "+961 1 234 567", email: "hello@example.com" },
  newsletter: { enabled: true, title: "Get drops first", subtitle: "Weekly menu. Zero spam.", buttonText: "Subscribe" },
  promo: { freeShippingEnabled: true, freeShippingThreshold: 30, freeShippingText: "🚚 Free delivery over $30", minOrderEnabled: false, minOrderAmount: 0, estimatedDeliveryText: "Same-day within Beirut" },
  display: { showSocial: true, showStock: true, showSaleBadges: true, showSearch: true, showCategories: true, confetti: true, hidePrices: false, hideOutOfStock: false, showDescriptionInCard: false },
  footer: { text: "Made with love in Beirut.", showHours: true, showAddress: true, showSocials: true, showPolicies: true, showContact: true },
  seo: { title: "Sugar Cloud — Fresh pastries", description: "Order fresh pastries in Beirut.", keywords: "bakery, matcha, beirut", index: true },
  analytics: {},
  locale: { rtl: false },
  cookieConsent: { enabled: true, text: "We use cookies to remember your cart.", acceptLabel: "OK" },
  taxNotice: { enabled: true, text: "Prices include 11% VAT" },
  labels: { addToCart: "Add", viewProduct: "View →", checkoutCta: "Order now" },
};

async function tryUpdate(patch) {
  const { error } = await sb.from("stores").update(patch).eq("id", storeId);
  return error;
}
let err = await tryUpdate({ theme, about: "We started in 2024 in a tiny kitchen.\n\nToday we deliver across Beirut.", hours: "Mon–Fri 8am–7pm\nSat 9am–5pm\nSun closed", address: "42 Gemmayze St, Beirut" });
if (err) {
  console.log("Extended update failed:", err.message);
  console.log("→ Falling back: theme only. Re-run migration 0003_app_extras.sql to enable about/hours/address.");
  err = await tryUpdate({ theme });
}
if (err) { console.log("Fatal:", err); process.exit(1); }
console.log("Seeded theme on:", storeId, "→ visit /sugar-cloud");
