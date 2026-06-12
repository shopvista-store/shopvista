"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Share2, Star } from "lucide-react";
import type { DemoStore } from "@/lib/demo/data";
import { StoreCover } from "./store-cover";
import {
  WhatsAppIcon,
  TelegramIcon,
  InstagramIcon,
  TikTokIcon,
  FacebookIcon,
  platformBrand,
} from "@/components/icons/platforms";

export function StoreHeader({ store }: { store: DemoStore }) {
  return (
    <div className="relative">
      {/* Cover (gradient / image / video) */}
      <div className="relative">
        <StoreCover store={store} />

        {/* Top-corner share */}
        <div className="container-page absolute inset-x-0 top-0 pt-5">
          <div className="flex justify-end">
            <button
              aria-label="Share store"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/30 text-white backdrop-blur-md transition hover:bg-white/40"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Identity row */}
      <div className="container-page relative -mt-16 sm:-mt-20">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-5">
            <Link href={`/${store.slug}`}>
              <motion.div
                initial={{ scale: 0.85, opacity: 0, rotate: -4 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", damping: 14, stiffness: 180 }}
                className={`relative grid h-28 w-28 place-items-center rounded-[2rem] border-[5px] border-white bg-gradient-to-br ${store.coverGradient} text-6xl shadow-glow sm:h-32 sm:w-32`}
              >
                {store.emoji}
                <span className="absolute -bottom-1.5 -right-1.5 grid h-7 w-7 place-items-center rounded-full bg-white shadow-soft">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-mint-500 text-[10px] font-black text-white">
                    ✓
                  </span>
                </span>
              </motion.div>
            </Link>
            <div className="pb-2">
              <div className="flex items-center gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-500">
                  @{store.slug}
                </p>
                <span className="rounded-full bg-mint-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-mint-700">
                  Open
                </span>
              </div>
              <h1 className="font-display text-3xl font-black tracking-tight text-ink-900 sm:text-4xl">
                {store.name}
              </h1>
              <p className="mt-1 max-w-md text-[15px] text-ink-600">{store.description}</p>
              <div className="mt-3 flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1 font-semibold text-ink-900">
                  <Star className="h-3.5 w-3.5 fill-butter-400 text-butter-400" />
                  <span>4.9</span>
                  <span className="text-ink-500">(284)</span>
                </div>
                <span className="text-ink-300">·</span>
                <span className="font-medium text-ink-500">1.2k followers</span>
                <span className="text-ink-300">·</span>
                <span className="font-medium text-ink-500">Replies in &lt; 1 hour</span>
              </div>
            </div>
          </div>

          {/* Channel buttons */}
          <div className="flex flex-wrap gap-2">
            {store.whatsappNumber && (
              <SocialButton
                href={`https://wa.me/${store.whatsappNumber.replace(/\D/g, "")}`}
                bg={platformBrand.whatsapp.bg}
                label="WhatsApp"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] text-white" />
              </SocialButton>
            )}
            {store.telegramHandle && (
              <SocialButton
                href={`https://t.me/${store.telegramHandle}`}
                bg={platformBrand.telegram.bg}
                label="Telegram"
              >
                <TelegramIcon className="h-[18px] w-[18px] text-white" />
              </SocialButton>
            )}
            {store.instagramHandle && (
              <SocialButton
                href={`https://instagram.com/${store.instagramHandle}`}
                bg={platformBrand.instagram.bg}
                label="Instagram"
              >
                <InstagramIcon className="h-[18px] w-[18px] text-white" />
              </SocialButton>
            )}
            {store.tiktokHandle && (
              <SocialButton
                href={`https://tiktok.com/@${store.tiktokHandle}`}
                bg={platformBrand.tiktok.bg}
                label="TikTok"
              >
                <TikTokIcon className="h-[18px] w-[18px] text-white" />
              </SocialButton>
            )}
            {store.facebookHandle && (
              <SocialButton
                href={`https://facebook.com/${store.facebookHandle}`}
                bg={platformBrand.facebook.bg}
                label="Facebook"
              >
                <FacebookIcon className="h-[18px] w-[18px] text-white" />
              </SocialButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialButton({
  href,
  bg,
  label,
  children,
}: {
  href: string;
  bg: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={`grid h-11 w-11 place-items-center rounded-2xl shadow-soft ring-1 ring-black/[0.04] transition hover:-translate-y-0.5 hover:shadow-card ${bg}`}
    >
      {children}
    </a>
  );
}
