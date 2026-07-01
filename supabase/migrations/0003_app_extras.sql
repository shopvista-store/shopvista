-- Extra columns the UI needs: emoji + gradient visuals, more chat channels,
-- and a JSONB theme bag for the storefront editor.
-- Idempotent — safe to re-run.

alter table public.stores
  add column if not exists emoji text not null default '🛍️',
  add column if not exists cover_gradient text not null default 'from-brand-300 to-brand-600',
  add column if not exists facebook_handle text,
  add column if not exists tiktok_handle text,
  add column if not exists theme jsonb not null default '{}'::jsonb,
  add column if not exists about text,
  add column if not exists hours text,
  add column if not exists address text;

alter table public.products
  add column if not exists emoji text not null default '📦',
  add column if not exists gradient text not null default 'from-brand-300 to-brand-600';
