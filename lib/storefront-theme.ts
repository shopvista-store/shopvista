export type StorefrontLayout = "grid" | "list" | "lookbook";
export type CoverMode = "theme" | "image" | "video";
export type CardStyle = "rounded" | "sharp" | "minimal" | "lush";
export type ProductSort = "newest" | "price-asc" | "price-desc" | "name";
export type FontFamily = "system" | "display" | "serif" | "rounded" | "mono";

export interface AnnouncementConfig {
  enabled: boolean;
  text: string;
  bgColor?: string;
  fgColor?: string;
  link?: string;
}

export interface HeroConfig {
  enabled: boolean;
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  ctaSecondaryText?: string;
  ctaSecondaryLink?: string;
  align?: "left" | "center";
  backgroundImageUrl?: string;
}

export interface AboutConfig {
  enabled: boolean;
  title?: string;
  body?: string;
  imageUrl?: string;
  bullets?: string[];
  founderName?: string;
  founderRole?: string;
  founderQuote?: string;
}

export interface FooterConfig {
  text?: string;
  showHours?: boolean;
  showAddress?: boolean;
  showSocials?: boolean;
  showPolicies?: boolean;
  showContact?: boolean;
}

export interface DisplayConfig {
  showSocial: boolean;
  showStock: boolean;
  showSaleBadges: boolean;
  showSearch: boolean;
  showCategories: boolean;
  confetti: boolean;
  hidePrices: boolean;
  hideOutOfStock: boolean;
  showDescriptionInCard: boolean;
}

export interface SeoConfig {
  title?: string;
  description?: string;
  keywords?: string;
  ogImageUrl?: string;
  faviconUrl?: string;
  index?: boolean;
}

export interface HeaderConfig {
  showRatings: boolean;
  ratingValue?: number; // 0-5
  ratingCount?: number;
  showFollowers: boolean;
  followerText?: string;
  showReplyTime: boolean;
  replyTimeText?: string;
  showVerifiedBadge: boolean;
  customBadges: string[]; // e.g. ["Local", "Organic"]
  status: "open" | "busy" | "closed" | "off";
  statusLabel?: string;
}

export interface PromoConfig {
  freeShippingEnabled: boolean;
  freeShippingThreshold: number; // number in store currency
  freeShippingText?: string;
  minOrderEnabled: boolean;
  minOrderAmount: number;
  whatsappGreetingPrefix?: string;
  estimatedDeliveryText?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}
export interface FaqConfig {
  enabled: boolean;
  title?: string;
  items: FaqItem[];
}

export interface Testimonial {
  text: string;
  name: string;
  role?: string;
  rating?: number;
}
export interface TestimonialsConfig {
  enabled: boolean;
  title?: string;
  items: Testimonial[];
}

export interface PolicyBlock {
  title: string;
  body: string;
}
export interface PoliciesConfig {
  enabled: boolean;
  blocks: PolicyBlock[];
}

export interface ContactConfig {
  phone?: string;
  email?: string;
  mapsUrl?: string;
  showContactBlock: boolean;
}

export interface AnalyticsConfig {
  googleAnalyticsId?: string;
  metaPixelId?: string;
  tiktokPixelId?: string;
}

export interface LocaleConfig {
  rtl: boolean;
}

export interface CardConfig {
  style: CardStyle;
  sort: ProductSort;
}

export interface StyleConfig {
  font: FontFamily;
  radiusScale: "sharp" | "soft" | "pill";
}

export interface NewsletterConfig {
  enabled: boolean;
  title?: string;
  subtitle?: string;
  buttonText?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface NavConfig {
  enabled: boolean;
  links: NavLink[];
}

export interface GalleryConfig {
  enabled: boolean;
  title?: string;
  images: string[]; // URLs
}

export interface VideoConfig {
  enabled: boolean;
  title?: string;
  url?: string; // YouTube/Vimeo/mp4
  caption?: string;
}

export interface TrustBadge {
  emoji: string;
  label: string;
}
export interface TrustConfig {
  enabled: boolean;
  title?: string;
  items: TrustBadge[];
}

export interface CountdownConfig {
  enabled: boolean;
  text: string;
  endsAt?: string; // ISO date
  bgColor?: string;
  fgColor?: string;
}

export interface WelcomePopupConfig {
  enabled: boolean;
  title?: string;
  body?: string;
  ctaText?: string;
  ctaLink?: string;
  emailCapture: boolean;
}

export interface AgeGateConfig {
  enabled: boolean;
  minAge: number;
  message?: string;
}

export interface CookieConsentConfig {
  enabled: boolean;
  text?: string;
  acceptLabel?: string;
}

export interface CustomFieldsConfig {
  askGiftMessage: boolean;
  askDeliveryDate: boolean;
  askAllergies: boolean;
  askCompanyName: boolean;
  extraNote?: string;
}

export interface LabelsConfig {
  addToCart?: string;
  viewProduct?: string;
  checkoutCta?: string;
  emptyCartText?: string;
}

export interface FeaturedProductsConfig {
  enabled: boolean;
  title?: string;
  productIds: string[];
}

export interface TaxNoticeConfig {
  enabled: boolean;
  text?: string; // e.g. "Prices include 11% VAT"
}

export interface InstagramFeedConfig {
  enabled: boolean;
  embedUrl?: string;
  title?: string;
}

export interface AdvancedConfig {
  customCss?: string;
}

export interface StorefrontTheme {
  // Branding
  logoUrl?: string;
  coverMode: CoverMode;
  coverImageUrl?: string;
  coverVideoUrl?: string;
  themeColor?: string;
  themeGradient?: string;
  style: StyleConfig;

  // Layout
  layout: StorefrontLayout;
  productsPerRow: 2 | 3 | 4;
  card: CardConfig;

  // Top
  header: HeaderConfig;
  announcement: AnnouncementConfig;

  // Body blocks
  hero: HeroConfig;
  about: AboutConfig;
  faq: FaqConfig;
  testimonials: TestimonialsConfig;
  newsletter: NewsletterConfig;
  policies: PoliciesConfig;

  // Behavior
  display: DisplayConfig;
  promo: PromoConfig;

  // Bottom
  contact: ContactConfig;
  footer: FooterConfig;

  // Meta
  seo: SeoConfig;
  analytics: AnalyticsConfig;
  locale: LocaleConfig;

  // New sections
  nav: NavConfig;
  gallery: GalleryConfig;
  video: VideoConfig;
  trust: TrustConfig;
  countdown: CountdownConfig;
  welcomePopup: WelcomePopupConfig;
  ageGate: AgeGateConfig;
  cookieConsent: CookieConsentConfig;
  customFields: CustomFieldsConfig;
  labels: LabelsConfig;
  featured: FeaturedProductsConfig;
  taxNotice: TaxNoticeConfig;
  instagramFeed: InstagramFeedConfig;
  advanced: AdvancedConfig;
}

export const defaultTheme: StorefrontTheme = {
  coverMode: "theme",
  layout: "grid",
  productsPerRow: 3,
  style: { font: "system", radiusScale: "soft" },
  card: { style: "rounded", sort: "newest" },
  header: {
    showRatings: false,
    showFollowers: false,
    showReplyTime: true,
    replyTimeText: "Replies in < 1 hour",
    showVerifiedBadge: true,
    customBadges: [],
    status: "open",
    statusLabel: "Open",
  },
  announcement: { enabled: false, text: "" },
  hero: { enabled: false, align: "center" },
  about: { enabled: false, bullets: [] },
  faq: { enabled: false, items: [] },
  testimonials: { enabled: false, items: [] },
  newsletter: { enabled: false },
  policies: { enabled: false, blocks: [] },
  display: {
    showSocial: true,
    showStock: true,
    showSaleBadges: true,
    showSearch: true,
    showCategories: true,
    confetti: true,
    hidePrices: false,
    hideOutOfStock: false,
    showDescriptionInCard: false,
  },
  promo: {
    freeShippingEnabled: false,
    freeShippingThreshold: 25,
    minOrderEnabled: false,
    minOrderAmount: 0,
  },
  contact: { showContactBlock: false },
  footer: {
    showHours: true,
    showAddress: true,
    showSocials: true,
    showPolicies: true,
    showContact: true,
  },
  seo: { index: true },
  analytics: {},
  locale: { rtl: false },
  nav: { enabled: false, links: [] },
  gallery: { enabled: false, images: [] },
  video: { enabled: false },
  trust: { enabled: false, items: [] },
  countdown: { enabled: false, text: "" },
  welcomePopup: { enabled: false, emailCapture: false },
  ageGate: { enabled: false, minAge: 18 },
  cookieConsent: { enabled: false },
  customFields: {
    askGiftMessage: false,
    askDeliveryDate: false,
    askAllergies: false,
    askCompanyName: false,
  },
  labels: {},
  featured: { enabled: false, productIds: [] },
  taxNotice: { enabled: false },
  instagramFeed: { enabled: false },
  advanced: {},
};

function mergeArrayOr<T>(raw: T[] | undefined, fallback: T[]): T[] {
  return Array.isArray(raw) ? raw : fallback;
}

export function mergeTheme(raw: Partial<StorefrontTheme> | null | undefined): StorefrontTheme {
  if (!raw) return defaultTheme;
  return {
    ...defaultTheme,
    ...raw,
    style: { ...defaultTheme.style, ...(raw.style ?? {}) },
    card: { ...defaultTheme.card, ...(raw.card ?? {}) },
    header: {
      ...defaultTheme.header,
      ...(raw.header ?? {}),
      customBadges: mergeArrayOr(raw.header?.customBadges, []),
    },
    announcement: { ...defaultTheme.announcement, ...(raw.announcement ?? {}) },
    hero: { ...defaultTheme.hero, ...(raw.hero ?? {}) },
    about: { ...defaultTheme.about, ...(raw.about ?? {}), bullets: mergeArrayOr(raw.about?.bullets, []) },
    faq: { ...defaultTheme.faq, ...(raw.faq ?? {}), items: mergeArrayOr(raw.faq?.items, []) },
    testimonials: { ...defaultTheme.testimonials, ...(raw.testimonials ?? {}), items: mergeArrayOr(raw.testimonials?.items, []) },
    newsletter: { ...defaultTheme.newsletter, ...(raw.newsletter ?? {}) },
    policies: { ...defaultTheme.policies, ...(raw.policies ?? {}), blocks: mergeArrayOr(raw.policies?.blocks, []) },
    display: { ...defaultTheme.display, ...(raw.display ?? {}) },
    promo: { ...defaultTheme.promo, ...(raw.promo ?? {}) },
    contact: { ...defaultTheme.contact, ...(raw.contact ?? {}) },
    footer: { ...defaultTheme.footer, ...(raw.footer ?? {}) },
    seo: { ...defaultTheme.seo, ...(raw.seo ?? {}) },
    analytics: { ...defaultTheme.analytics, ...(raw.analytics ?? {}) },
    locale: { ...defaultTheme.locale, ...(raw.locale ?? {}) },
    nav: { ...defaultTheme.nav, ...(raw.nav ?? {}), links: mergeArrayOr(raw.nav?.links, []) },
    gallery: { ...defaultTheme.gallery, ...(raw.gallery ?? {}), images: mergeArrayOr(raw.gallery?.images, []) },
    video: { ...defaultTheme.video, ...(raw.video ?? {}) },
    trust: { ...defaultTheme.trust, ...(raw.trust ?? {}), items: mergeArrayOr(raw.trust?.items, []) },
    countdown: { ...defaultTheme.countdown, ...(raw.countdown ?? {}) },
    welcomePopup: { ...defaultTheme.welcomePopup, ...(raw.welcomePopup ?? {}) },
    ageGate: { ...defaultTheme.ageGate, ...(raw.ageGate ?? {}) },
    cookieConsent: { ...defaultTheme.cookieConsent, ...(raw.cookieConsent ?? {}) },
    customFields: { ...defaultTheme.customFields, ...(raw.customFields ?? {}) },
    labels: { ...defaultTheme.labels, ...(raw.labels ?? {}) },
    featured: { ...defaultTheme.featured, ...(raw.featured ?? {}), productIds: mergeArrayOr(raw.featured?.productIds, []) },
    taxNotice: { ...defaultTheme.taxNotice, ...(raw.taxNotice ?? {}) },
    instagramFeed: { ...defaultTheme.instagramFeed, ...(raw.instagramFeed ?? {}) },
    advanced: { ...defaultTheme.advanced, ...(raw.advanced ?? {}) },
  };
}

export const PRESET_THEMES = [
  { id: "violet", name: "Violet", gradient: "from-brand-300 via-brand-400 to-brand-600", color: "#a855f7" },
  { id: "matcha", name: "Matcha", gradient: "from-mint-300 via-mint-400 to-mint-600", color: "#22c55e" },
  { id: "coral", name: "Coral", gradient: "from-butter-300 via-butter-400 to-butter-500", color: "#f97316" },
  { id: "ocean", name: "Ocean", gradient: "from-sky-300 via-sky-400 to-sky-600", color: "#0ea5e9" },
  { id: "midnight", name: "Midnight", gradient: "from-ink-700 via-ink-800 to-ink-950", color: "#0f172a" },
  { id: "blush", name: "Blush", gradient: "from-pink-200 via-rose-300 to-rose-400", color: "#f43f5e" },
  { id: "sunset", name: "Sunset", gradient: "from-amber-300 via-orange-400 to-rose-500", color: "#f59e0b" },
  { id: "forest", name: "Forest", gradient: "from-emerald-400 via-emerald-600 to-teal-800", color: "#059669" },
  { id: "mocha", name: "Mocha", gradient: "from-amber-700 via-stone-700 to-stone-900", color: "#78350f" },
  { id: "cherry", name: "Cherry", gradient: "from-rose-400 via-red-500 to-red-700", color: "#dc2626" },
  { id: "iris", name: "Iris", gradient: "from-fuchsia-400 via-violet-500 to-indigo-700", color: "#8b5cf6" },
  { id: "neon", name: "Neon", gradient: "from-lime-300 via-emerald-400 to-cyan-500", color: "#10b981" },
];

export const FONT_OPTIONS: { id: FontFamily; label: string; preview: string }[] = [
  { id: "system", label: "Default", preview: "Aa" },
  { id: "display", label: "Display", preview: "Aa" },
  { id: "serif", label: "Serif", preview: "Aa" },
  { id: "rounded", label: "Rounded", preview: "Aa" },
  { id: "mono", label: "Mono", preview: "Aa" },
];
