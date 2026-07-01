import { notFound } from "next/navigation";
import Script from "next/script";
import { getStoreBySlug } from "@/lib/data";
import { mergeTheme } from "@/lib/storefront-theme";
import { StoreHeader } from "@/components/storefront/store-header";
import { CartButton } from "@/components/storefront/cart-button";
import { AnnouncementBar } from "@/components/storefront/announcement-bar";
import { StoreFooter } from "@/components/storefront/store-footer";
import { PromoBanner } from "@/components/storefront/promo-banner";
import { CountdownBar } from "@/components/storefront/countdown-bar";
import { NavLinks } from "@/components/storefront/nav-links";
import { WelcomePopup, AgeGate, CookieConsent } from "@/components/storefront/popups";

export default async function StoreLayout({
  params,
  children,
}: {
  params: Promise<{ storeSlug: string }>;
  children: React.ReactNode;
}) {
  const { storeSlug } = await params;
  const store = await getStoreBySlug(storeSlug);
  if (!store) notFound();
  const theme = mergeTheme(store.theme as Record<string, unknown> | null);

  return (
    <div className="min-h-screen bg-white" dir={theme.locale.rtl ? "rtl" : "ltr"}>
      {theme.advanced.customCss && (
        <style dangerouslySetInnerHTML={{ __html: theme.advanced.customCss }} />
      )}
      {theme.analytics.googleAnalyticsId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${theme.analytics.googleAnalyticsId}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${theme.analytics.googleAnalyticsId}');
          `}</Script>
        </>
      )}
      {theme.analytics.metaPixelId && (
        <Script id="fb-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init','${theme.analytics.metaPixelId}');fbq('track','PageView');
        `}</Script>
      )}
      <AgeGate config={theme.ageGate} slug={store.slug} />
      <WelcomePopup config={theme.welcomePopup} slug={store.slug} />
      <CountdownBar config={theme.countdown} />
      <AnnouncementBar config={theme.announcement} />
      <StoreHeader store={store} header={theme.header} showSocial={theme.display.showSocial} />
      <NavLinks config={theme.nav} />
      <PromoBanner config={theme.promo} currency={store.currency} />
      <main className="pb-32">{children}</main>
      <StoreFooter config={theme.footer} store={store} />
      <CartButton store={store} />
      <CookieConsent config={theme.cookieConsent} slug={store.slug} />
    </div>
  );
}
