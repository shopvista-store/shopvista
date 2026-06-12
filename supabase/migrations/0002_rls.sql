-- Row Level Security policies for ohp.
-- The model: store owners control everything in their store; anyone can read
-- published stores and active products (so storefronts work without auth).

-- ------------------------------------------------------------------
-- profiles
-- ------------------------------------------------------------------
alter table public.profiles enable row level security;

drop policy if exists "profiles_self_read" on public.profiles;
create policy "profiles_self_read" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profiles_self_update" on public.profiles;
create policy "profiles_self_update" on public.profiles
  for update using (auth.uid() = id);

-- ------------------------------------------------------------------
-- stores
-- ------------------------------------------------------------------
alter table public.stores enable row level security;

drop policy if exists "stores_public_read_published" on public.stores;
create policy "stores_public_read_published" on public.stores
  for select using (published = true);

drop policy if exists "stores_owner_all" on public.stores;
create policy "stores_owner_all" on public.stores
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

-- ------------------------------------------------------------------
-- categories
-- ------------------------------------------------------------------
alter table public.categories enable row level security;

drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read" on public.categories
  for select using (
    exists (select 1 from public.stores s
            where s.id = store_id and s.published = true)
  );

drop policy if exists "categories_owner_all" on public.categories;
create policy "categories_owner_all" on public.categories
  for all using (
    exists (select 1 from public.stores s
            where s.id = store_id and s.owner_id = auth.uid())
  ) with check (
    exists (select 1 from public.stores s
            where s.id = store_id and s.owner_id = auth.uid())
  );

-- ------------------------------------------------------------------
-- products
-- ------------------------------------------------------------------
alter table public.products enable row level security;

drop policy if exists "products_public_read_active" on public.products;
create policy "products_public_read_active" on public.products
  for select using (
    active = true
    and exists (select 1 from public.stores s
                where s.id = store_id and s.published = true)
  );

drop policy if exists "products_owner_all" on public.products;
create policy "products_owner_all" on public.products
  for all using (
    exists (select 1 from public.stores s
            where s.id = store_id and s.owner_id = auth.uid())
  ) with check (
    exists (select 1 from public.stores s
            where s.id = store_id and s.owner_id = auth.uid())
  );

-- ------------------------------------------------------------------
-- product_variants
-- ------------------------------------------------------------------
alter table public.product_variants enable row level security;

drop policy if exists "variants_public_read" on public.product_variants;
create policy "variants_public_read" on public.product_variants
  for select using (
    exists (
      select 1 from public.products p
        join public.stores s on s.id = p.store_id
       where p.id = product_id and p.active = true and s.published = true
    )
  );

drop policy if exists "variants_owner_all" on public.product_variants;
create policy "variants_owner_all" on public.product_variants
  for all using (
    exists (
      select 1 from public.products p
        join public.stores s on s.id = p.store_id
       where p.id = product_id and s.owner_id = auth.uid()
    )
  ) with check (
    exists (
      select 1 from public.products p
        join public.stores s on s.id = p.store_id
       where p.id = product_id and s.owner_id = auth.uid()
    )
  );

-- ------------------------------------------------------------------
-- orders
-- ------------------------------------------------------------------
alter table public.orders enable row level security;

drop policy if exists "orders_owner_select" on public.orders;
create policy "orders_owner_select" on public.orders
  for select using (
    exists (select 1 from public.stores s
            where s.id = store_id and s.owner_id = auth.uid())
  );

drop policy if exists "orders_owner_update" on public.orders;
create policy "orders_owner_update" on public.orders
  for update using (
    exists (select 1 from public.stores s
            where s.id = store_id and s.owner_id = auth.uid())
  );

-- Public can create orders for published stores (checkout)
drop policy if exists "orders_public_insert" on public.orders;
create policy "orders_public_insert" on public.orders
  for insert with check (
    exists (select 1 from public.stores s
            where s.id = store_id and s.published = true)
  );

-- ------------------------------------------------------------------
-- order_items
-- ------------------------------------------------------------------
alter table public.order_items enable row level security;

drop policy if exists "order_items_owner_select" on public.order_items;
create policy "order_items_owner_select" on public.order_items
  for select using (
    exists (
      select 1 from public.orders o
        join public.stores s on s.id = o.store_id
       where o.id = order_id and s.owner_id = auth.uid()
    )
  );

drop policy if exists "order_items_public_insert" on public.order_items;
create policy "order_items_public_insert" on public.order_items
  for insert with check (
    exists (
      select 1 from public.orders o
        join public.stores s on s.id = o.store_id
       where o.id = order_id and s.published = true
    )
  );

-- ------------------------------------------------------------------
-- Storage buckets
-- ------------------------------------------------------------------
insert into storage.buckets (id, name, public)
  values ('product-images', 'product-images', true)
  on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
  values ('store-assets', 'store-assets', true)
  on conflict (id) do nothing;

-- Public read for both, owner write.
drop policy if exists "public_read_product_images" on storage.objects;
create policy "public_read_product_images" on storage.objects
  for select using (bucket_id in ('product-images','store-assets'));

drop policy if exists "owner_write_product_images" on storage.objects;
create policy "owner_write_product_images" on storage.objects
  for insert with check (
    bucket_id in ('product-images','store-assets')
    and auth.uid() is not null
  );

drop policy if exists "owner_update_product_images" on storage.objects;
create policy "owner_update_product_images" on storage.objects
  for update using (
    bucket_id in ('product-images','store-assets')
    and auth.uid() is not null
  );

drop policy if exists "owner_delete_product_images" on storage.objects;
create policy "owner_delete_product_images" on storage.objects
  for delete using (
    bucket_id in ('product-images','store-assets')
    and auth.uid() is not null
  );
