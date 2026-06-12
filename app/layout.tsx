import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

// One family across the whole app. Hierarchy comes from weight + size, not
// from mixing typefaces. Both --font-geist (sans) and --font-cal (display)
// point here so existing font-sans / font-display classes resolve to Inter.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "ohp — Sell anything, anywhere your customers chat",
  description:
    "The fastest way to launch a beautiful online store for WhatsApp, Telegram and Instagram. No code, no fees, no nonsense.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "ohp — Sell anywhere your customers chat",
    description: "Launch your store in 60 seconds.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} bg-white`}>
      <body className="min-h-screen font-sans antialiased">
        {children}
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
