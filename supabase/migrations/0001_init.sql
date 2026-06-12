-- ohp initial schema
-- Postgres / Supabase
-- Run via Supabase CLI:  supabase db push
-- Or paste into the Supabase SQL editor.

create extension if not exists "pgcrypto";

-- ------------------------------------------------------------------
-- profiles  (1:1 with auth.users)
-- ------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  phone       text,
  full_name   text,
  avatar_url  text,
  created_at  timestamptz not null default now()
);

-- ------------------------------------------------------------------
-- stores
-- ------------------------------------------------------------------
create table if not exists public.stores (
  id                uuid primary key default gen_random_uuid(),
  owner_id          uuid not null references public.profiles(id) on delete cascade,
  name              text not null,
  slug              text not null unique,
  description       text,
  logo_url          text,
  cover_url         text,
  theme_color       text not null default '#f43f6f',
  currency          text not null default 'USD',
  whatsapp_number   text,
  telegram_handle   text,
  instagram_handle  text,
  custom_domain     text unique,
  published         boolean not null default false,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create index if not exists stores_owner_id_idx on public.stores(owner_id);

-- ------------------------------------------------------------------
-- categories
-- ------------------------------------------------------------------
create table if not exists public.categories (
  id          uuid primary key default gen_random_uuid(),
  store_id    uuid not null references public.stores(id) on delete cascade,
  name        text not null,
  slug        text not null,
  position    integer not null default 0,
  created_at  timestamptz not null default now(),
  unique (store_id, slug)
);
create index if not exists categories_store_id_idx on public.categories(store_id);

-- ------------------------------------------------------------------
-- products
-- ------------------------------------------------------------------
create table if not exists public.products (
  id                uuid primary key default gen_random_uuid(),
  store_id          uuid not null references public.stores(id) on delete cascade,
  category_id       uuid references public.categories(id) on delete set null,
  name              text not null,
  description       text,
  price             numeric(12,2) not null,
  compare_at_price  numeric(12,2),
  images            text[] not null default '{}',
  stock             integer,
  sku               text,
  active            boolean not null default true,
  position          integer not null default 0,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create index if not exists products_store_id_idx on public.products(store_id);
create index if not exists products_active_idx on public.products(store_id, active);

-- ------------------------------------------------------------------
-- product_variants
-- ------------------------------------------------------------------
create table if not exists public.product_variants (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid not null references public.products(id) on delete cascade,
  name        text not null,
  options     jsonb not null default '{}',
  price       numeric(12,2),
  stock       integer,
  sku         text
);
create index if not exists product_variants_product_id_idx on public.product_variants(product_id);

-- ------------------------------------------------------------------
-- order status enum
-- ------------------------------------------------------------------
do $$ begin
  create type public.order_status as enum
    ('pending','confirmed','preparing','shipped','delivered','cancelled');
exception when duplicate_object then null; end $$;

-- ------------------------------------------------------------------
-- orders
-- ------------------------------------------------------------------
create table if not exists public.orders (
  id                uuid primary key default gen_random_uuid(),
  store_id          uuid not null references public.stores(id) on delete cascade,
  order_number      text not null,
  customer_name     text not null,
  customer_phone    text not null,
  customer_email    text,
  shipping_address  jsonb,
  subtotal          numeric(12,2) not null,
  shipping_fee      numeric(12,2) not null default 0,
  total             numeric(12,2) not null,
  currency          text not null default 'USD',
  status            public.order_status not null default 'pending',
  payment_method    text,
  notes             text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  unique (store_id, order_number)
);
create index if not exists orders_store_id_idx on public.orders(store_id);
create index if not exists orders_status_idx on public.orders(store_id, status);

-- ------------------------------------------------------------------
-- order_items
-- ------------------------------------------------------------------
create table if not exists public.order_items (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references public.orders(id) on delete cascade,
  product_id  uuid references public.products(id) on delete set null,
  variant_id  uuid references public.product_variants(id) on delete set null,
  name        text not null,
  price       numeric(12,2) not null,
  quantity    integer not null,
  image_url   text
);
create index if not exists order_items_order_id_idx on public.order_items(order_id);

-- ------------------------------------------------------------------
-- updated_at triggers
-- ------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists trg_stores_updated on public.stores;
create trigger trg_stores_updated before update on public.stores
  for each row execute function public.set_updated_at();

drop trigger if exists trg_products_updated on public.products;
create trigger trg_products_updated before update on public.products
  for each row execute function public.set_updated_at();

drop trigger if exists trg_orders_updated on public.orders;
create trigger trg_orders_updated before update on public.orders
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------------
-- order_number generation: STORE-XXXXX
-- ------------------------------------------------------------------
create or replace function public.generate_order_number()
returns trigger language plpgsql as $$
declare
  next_num int;
begin
  if new.order_number is null or new.order_number = '' then
    select coalesce(max((regexp_match(order_number, '#(\d+)$'))[1]::int), 1000) + 1
      into next_num
      from public.orders
      where store_id = new.store_id;
    new.order_number := '#' || next_num;
  end if;
  return new;
end $$;

drop trigger if exists trg_orders_number on public.orders;
create trigger trg_orders_number before insert on public.orders
  for each row execute function public.generate_order_number();

-- ------------------------------------------------------------------
-- profile auto-creation on signup
-- ------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, phone)
  values (new.id, new.phone)
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
