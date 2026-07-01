import { createClient } from "@supabase/supabase-js";
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

// Grab any published store. If none, exit with a hint.
const { data: stores } = await sb.from("stores").select("*").limit(1);
if (!stores?.length) {
  console.log("No stores in DB. Sign in and create one via /onboarding first.");
  process.exit(0);
}
const store = stores[0];
console.log("Seeding theme on:", store.slug, store.id);

const theme = {
  announcement: { enabled: true, text: "🎉 Free delivery on orders over $30 — this week only", bgColor: "#101828", fgColor: "#ffffff" },
  hero: { enabled: true, title: "Tiny-batch pastries, made fresh daily", subtitle: "Stone-ground flour, French butter, an oven that never sleeps.", ctaText: "Shop today's drop", ctaLink: "#products", align: "center" },
  header: { showRatings: true, ratingValue: 4.9, ratingCount: 284, showFollowers: true, followerText: "1.2k followers", showReplyTime: true, replyTimeText: "Replies in < 1 hour", showVerifiedBadge: true, customBadges: ["Local", "Fresh"], status: "open", statusLabel: "Open" },
  nav: { enabled: true, links: [{ label: "Menu", href: "#products" }, { label: "About", href: "#about" }, { label: "FAQ", href: "#faq" }] },
  layout: "grid", productsPerRow: 3,
  card: { style: "rounded", sort: "newest" },
  style: { font: "system", radiusScale: "soft" },
  trust: { enabled: true, title: "Why shop with us", items: [{ emoji: "🚚", label: "Same-day delivery" }, { emoji: "💳", label: "Cash or card" }, { emoji: "🌱", label: "Locally sourced" }, { emoji: "⭐", label: "1000+ 5-star reviews" }] },
  video: { enabled: true, title: "How we bake", url: "https://youtube.com/watch?v=dQw4w9WgXcQ", caption: "30-second behind the scenes" },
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
    { q: "Can I customize an order?", a: "Absolutely — mention it in the notes at checkout." },
  ] },
  testimonials: { enabled: true, title: "Loved by customers", items: [
    { text: "Best matcha latte in Beirut. I order weekly!", name: "Nour A.", role: "Achrafieh", rating: 5 },
    { text: "The cookies are so good I've become a regular.", name: "Karim R.", role: "Hamra", rating: 5 },
    { text: "Delivered exactly on time — package was beautiful.", name: "Lara T.", rating: 5 },
  ] },
  policies: { enabled: true, blocks: [
    { title: "Returns", body: "Not happy? Reply on WhatsApp within 24h and we'll make it right." },
    { title: "Shipping", body: "Same-day within Beirut · next-day for surrounding areas. Free over $30." },
  ] },
  contact: { showContactBlock: true, phone: "+961 1 234 567", email: "hello@sugarcloud.example", mapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3311.859!2d35.5!3d33.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1" },
  newsletter: { enabled: true, title: "Get drops first", subtitle: "Weekly menu. Zero spam.", buttonText: "Subscribe" },
  promo: { freeShippingEnabled: true, freeShippingThreshold: 30, freeShippingText: "🚚 Free delivery over $30 in Beirut", minOrderEnabled: false, minOrderAmount: 0, estimatedDeliveryText: "Same-day within Beirut" },
  display: { showSocial: true, showStock: true, showSaleBadges: true, showSearch: true, showCategories: true, confetti: true, hidePrices: false, hideOutOfStock: false, showDescriptionInCard: false },
  footer: { text: "Made with love in Beirut.", showHours: true, showAddress: true, showSocials: true, showPolicies: true, showContact: true },
  seo: { title: "Sugar Cloud — Fresh pastries, daily", description: "Order same-day delivery of fresh pastries in Beirut.", keywords: "bakery, matcha, pastries, beirut", index: true },
  analytics: {},
  locale: { rtl: false },
  countdown: { enabled: false, text: "" },
  welcomePopup: { enabled: false, emailCapture: false },
  ageGate: { enabled: false, minAge: 18 },
  cookieConsent: { enabled: true, text: "We use cookies to remember your cart.", acceptLabel: "OK" },
  customFields: { askGiftMessage: true, askDeliveryDate: true, askAllergies: true, askCompanyName: false },
  labels: { addToCart: "Add", viewProduct: "View →", checkoutCta: "Order now" },
  featured: { enabled: false, productIds: [] },
  taxNotice: { enabled: true, text: "Prices include 11% VAT" },
  instagramFeed: { enabled: false },
  advanced: {},
};

const { error } = await sb
  .from("stores")
  .update({
    theme,
    about: "We started in 2024 in a small kitchen in Beirut, with one recipe and a lot of butter.\n\nToday we deliver to hundreds of homes across the city — one warm, fresh, ridiculously good pastry at a time.",
    hours: "Mon–Fri 8am–7pm\nSat 9am–5pm\nSun closed",
    address: "42 Gemmayze St, Beirut",
  })
  .eq("id", store.id);
if (error) {
  console.log("ERR:", error);
  process.exit(1);
}
console.log("Seeded. Open http://localhost:59989/" + store.slug);
