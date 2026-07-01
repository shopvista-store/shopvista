"use client";

import type { DemoStore, DemoProduct, DemoCategory } from "@/lib/demo/data";
import type { PlanId } from "@/lib/plans";

/**
 * Lightweight client-side store registry backed by localStorage.
 * Until Supabase is wired, this is the seller's "account" — name, email,
 * plan, referral code, and their store.
 */

export interface MyAccount {
  name: string;
  phone: string;
  email?: string;
  plan: PlanId;
  referralCode: string;       // unique link suffix this seller hands out
  referredBy?: string;        // who invited them, if any
  createdAt: string;
}

export interface MyStore {
  account?: MyAccount;        // optional for back-compat with older saves
  store: DemoStore;
  categories: DemoCategory[];
  products: DemoProduct[];
  createdAt: string;
}

const KEY = "ohp.myStore";

export function saveMyStore(data: MyStore) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // storage unavailable — ignore
  }
}

export function getMyStore(): MyStore | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as MyStore) : null;
  } catch {
    return null;
  }
}

export function clearMyStore() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 40);
}

/** Random short referral code (8 chars, URL-safe). */
export function newReferralCode(): string {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789"; // no look-alikes
  let out = "";
  for (let i = 0; i < 8; i++) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return out;
}

/** Update just the plan on the existing saved store. */
export function setMyPlan(plan: PlanId) {
  const cur = getMyStore();
  if (!cur || !cur.account) return;
  saveMyStore({ ...cur, account: { ...cur.account, plan } });
}
