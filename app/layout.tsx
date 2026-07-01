import type { Metadata } from "next";
import { Toaster } from "sonner";
import { I18nProvider } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "ohp — Sell anything, anywhere your customers chat",
  description:
    "The fastest way to launch a beautiful online store for WhatsApp, Instagram, Facebook and TikTok. No code, no fees, no nonsense.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "ohp — Sell anywhere your customers chat",
    description: "Launch your store in 60 seconds.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-white">
      <body className="min-h-screen font-sans antialiased">
        <I18nProvider>
          {children}
        </I18nProvider>
        <Toaster
          position="top-center"
          toastOptions={{
            classNames: {
              toast:
                "!rounded-2xl !border !border-ink-100 !bg-white !shadow-card !text-ink-900",
            },
          }}
        />
      </body>
    </html>
  );
}
