-- Phase 1 of the admin panel / CMS architecture rollout.
-- Run this once in the Supabase SQL editor, after supabase/schema.sql.
-- Safe to re-run: every statement uses "if not exists" / "if not exists" guards.

-- 1. Shared content status enum, reused by every publishable content table
--    added in this and later phases.
do $$
begin
  if not exists (select 1 from pg_type where typname = 'content_status') then
    create type content_status as enum ('draft', 'published', 'scheduled', 'archived', 'inactive');
  end if;
end $$;

-- 2. Extend products with status/scheduling. Existing rows default to
--    'published' so nothing currently live disappears after this migration.
alter table products
  add column if not exists status content_status not null default 'published',
  add column if not exists published_at timestamptz,
  add column if not exists scheduled_at timestamptz;

update products set published_at = created_at where published_at is null;

-- 3. Multi-image gallery support. products.image_url is kept for now
--    (used as the primary/thumbnail image) and will be dropped in the
--    Phase 9 cleanup once every row has a matching product_images row.
--    A future "is this a variant photo?" distinction (e.g. a nullable
--    variant_id, or an image_type column) can be added the same additive
--    way once variants exist — no reshape needed now.
create table if not exists product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  image_url text not null,
  alt_tr text,
  alt_en text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists product_images_product_id_idx on product_images (product_id, sort_order);
alter table product_images enable row level security;

-- Give every existing product at least one gallery row matching its
-- current thumbnail, so nothing renders with an empty gallery before the
-- richer `npm run seed:product-images` script is run.
insert into product_images (product_id, image_url, sort_order)
select p.id, p.image_url, 0
from products p
where not exists (
  select 1 from product_images pi where pi.product_id = p.id
);

-- 4. Generic audit log, shared by every module (products today, more
--    entity_type values added as later phases ship).
create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor text not null,
  action text not null,
  entity_type text not null,
  entity_id text,
  summary text not null,
  metadata jsonb,
  created_at timestamptz not null default now()
);
create index if not exists audit_logs_created_at_idx on audit_logs (created_at desc);
create index if not exists audit_logs_entity_type_idx on audit_logs (entity_type);
alter table audit_logs enable row level security;
