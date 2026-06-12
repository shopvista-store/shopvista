// Minimal database type — replace with generated types from
// `npx supabase gen types typescript --project-id <id> > lib/supabase/types.ts`
// once you connect a real Supabase project.

export type Json = string | number | boolean | null | { [k: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          phone: string | null;
          full_name: string | null;
          avatar_url: string | null;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["profiles"]["Row"]> & { id: string };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Row"]>;
      };
      stores: {
        Row: {
          id: string;
          owner_id: string;
          name: string;
          slug: string;
          description: string | null;
          logo_url: string | null;
          cover_url: string | null;
          theme_color: string;
          currency: string;
          whatsapp_number: string | null;
          telegram_handle: string | null;
          instagram_handle: string | null;
          custom_domain: string | null;
          published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["stores"]["Row"]> & { owner_id: string; name: string; slug: string };
        Update: Partial<Database["public"]["Tables"]["stores"]["Row"]>;
      };
      categories: {
        Row: {
          id: string;
          store_id: string;
          name: string;
          slug: string;
          position: number;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["categories"]["Row"]> & { store_id: string; name: string; slug: string };
        Update: Partial<Database["public"]["Tables"]["categories"]["Row"]>;
      };
      products: {
        Row: {
          id: string;
          store_id: string;
          category_id: string | null;
          name: string;
          description: string | null;
          price: number;
          compare_at_price: number | null;
          images: string[];
          stock: number | null;
          sku: string | null;
          active: boolean;
          position: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["products"]["Row"]> & { store_id: string; name: string; price: number };
        Update: Partial<Database["public"]["Tables"]["products"]["Row"]>;
      };
      product_variants: {
        Row: {
          id: string;
          product_id: string;
          name: string;
          options: Json;
          price: number | null;
          stock: number | null;
          sku: string | null;
        };
        Insert: Partial<Database["public"]["Tables"]["product_variants"]["Row"]> & { product_id: string; name: string };
        Update: Partial<Database["public"]["Tables"]["product_variants"]["Row"]>;
      };
      orders: {
        Row: {
          id: string;
          store_id: string;
          order_number: string;
          customer_name: string;
          customer_phone: string;
          customer_email: string | null;
          shipping_address: Json | null;
          subtotal: number;
          shipping_fee: number;
          total: number;
          currency: string;
          status: "pending" | "confirmed" | "preparing" | "shipped" | "delivered" | "cancelled";
          payment_method: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["orders"]["Row"]> & {
          store_id: string;
          customer_name: string;
          customer_phone: string;
          subtotal: number;
          total: number;
        };
        Update: Partial<Database["public"]["Tables"]["orders"]["Row"]>;
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string | null;
          variant_id: string | null;
          name: string;
          price: number;
          quantity: number;
          image_url: string | null;
        };
        Insert: Partial<Database["public"]["Tables"]["order_items"]["Row"]> & {
          order_id: string;
          name: string;
          price: number;
          quantity: number;
        };
        Update: Partial<Database["public"]["Tables"]["order_items"]["Row"]>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      order_status: "pending" | "confirmed" | "preparing" | "shipped" | "delivered" | "cancelled";
    };
  };
}
