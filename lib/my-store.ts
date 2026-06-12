"use client";

import type { DemoStore, DemoProduct, DemoCategory } from "@/lib/demo/data";

/**
 * Lightweight client-side store registry backed by localStorage.
 * Lets the super-admin / trial flow "create" a real store and then view it,
 * without any backend — perfect for verifying the end-to-end process.
 */

export interface MyStore {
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
