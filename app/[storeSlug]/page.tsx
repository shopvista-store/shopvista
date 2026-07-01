import { notFound } from "next/navigation";
import { getStoreBySlug, getStoreProducts, getStoreCategories } from "@/lib/data";
import { mergeTheme } from "@/lib/storefront-theme";
import { StorefrontGrid } from "@/components/storefront/storefront-grid";
import { HeroBlock } from "@/components/storefront/hero-block";
import { AboutBlock } from "@/components/storefront/about-block";
import { FaqBlock } from "@/components/storefront/faq-block";
import { TestimonialsBlock } from "@/components/storefront/testimonials-block";
import { PoliciesBlock } from "@/components/storefront/policies-block";
import { ContactBlock } from "@/components/storefront/contact-block";
import { NewsletterBlock } from "@/components/storefront/newsletter-block";
import { GalleryBlock } from "@/components/storefront/gallery-block";
import { VideoBlock } from "@/components/storefront/video-block";
import { TrustBlock } from "@/components/storefront/trust-block";
import { InstagramBlock } from "@/components/storefront/instagram-block";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  const store = await getStoreBySlug(storeSlug);
  if (!store) return {};
  const theme = mergeTheme(store.theme as Record<string, unknown> | null);
  return {
    title: theme.seo.title || `${store.name} — ohp`,
    description: theme.seo.description || store.description,
    keywords: theme.seo.keywords,
    robots: theme.seo.index === false ? { index: false, follow: false } : undefined,
    openGraph: {
      title: theme.seo.title || store.name,
      description: theme.seo.description || store.description,
      images: theme.seo.ogImageUrl ? [theme.seo.ogImageUrl] : undefined,
    },
    icons: theme.seo.faviconUrl ? { icon: theme.seo.faviconUrl } : undefined,
  };
}

function sortProducts<T extends { createdAt: string; price: number; name: string }>(
  arr: T[],
  sort: "newest" | "price-asc" | "price-desc" | "name"
) {
  const copy = [...arr];
  if (sort === "price-asc") copy.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") copy.sort((a, b) => b.price - a.price);
  else if (sort === "name") copy.sort((a, b) => a.name.localeCompare(b.name));
  else copy.sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
  return copy;
}

export default async function StorefrontPage({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  const store = await getStoreBySlug(storeSlug);
  if (!store) notFound();
  const theme = mergeTheme(store.theme as Record<string, unknown> | null);
  const [categories, productsRaw] = await Promise.all([
    getStoreCategories(store.id),
    getStoreProducts(store.id),
  ]);
  const products = sortProducts(
    theme.display.hideOutOfStock ? productsRaw.filter((p) => p.stock === null || p.stock > 0) : productsRaw,
    theme.card.sort
  );

  return (
    <>
      <HeroBlock config={theme.hero} />
      <TrustBlock config={theme.trust} />
      <VideoBlock config={theme.video} />
      <div className="container-page mt-8 sm:mt-10">
        <StorefrontGrid
          store={store}
          categories={categories}
          products={products}
          layout={theme.layout}
          productsPerRow={theme.productsPerRow}
          showSearch={theme.display.showSearch}
          showStock={theme.display.showStock}
          showSaleBadges={theme.display.showSaleBadges}
        />
      </div>
      <GalleryBlock config={theme.gallery} />
      <AboutBlock config={theme.about} body={store.about} />
      <TestimonialsBlock config={theme.testimonials} />
      <FaqBlock config={theme.faq} />
      <PoliciesBlock config={theme.policies} />
      <ContactBlock config={theme.contact} store={store} />
      <InstagramBlock config={theme.instagramFeed} />
      <NewsletterBlock config={theme.newsletter} />
    </>
  );
}
