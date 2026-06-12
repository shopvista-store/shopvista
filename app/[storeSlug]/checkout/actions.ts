"use server";

import { createOrder, type NewOrderInput } from "@/lib/data";

/** Server action: persist a storefront order (Supabase when configured). */
export async function placeOrder(input: NewOrderInput) {
  return createOrder(input);
}
