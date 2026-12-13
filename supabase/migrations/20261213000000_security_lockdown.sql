-- =====================================================================
-- goMarket: security lock-down (round 1)
--
-- HOW TO RUN: Supabase dashboard > SQL Editor > New query > paste this
-- whole file > Run. It is safe to run more than once.
--
-- What it does:
--   1. Makes sure every account has a profile row (store name, WhatsApp,
--      state, role, status) and creates one automatically on sign-up.
--   2. Adds database security rules (Row Level Security):
--        - anyone can view listings from active sellers
--        - sellers can only add/edit/delete THEIR OWN listings
--        - only admins can promote, flag, or edit other people's listings
--        - personal details (email, ID number) are private
--   3. Adds a real "suspend account" action for admins that blocks login
--      and hides the seller's listings.
--   4. Adds a safe "count a product view" action for visitors.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. PROFILES
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.profiles
  add column if not exists full_name      text,
  add column if not exists email          text,
  add column if not exists phone          text,
  add column if not exists whatsapp_phone text,
  add column if not exists store_name     text,
  add column if not exists category       text,
  add column if not exists state_region   text,
  add column if not exists role           text default 'vendor',
  add column if not exists kyc_status     text default 'pending',
  add column if not exists status         text default 'active',
  add column if not exists last_seen      timestamptz,
  add column if not exists id_type        text,
  add column if not exists id_number      text;

update public.profiles set status = 'active' where status is null;
update public.profiles set role = 'vendor' where role is null;

-- Create a profile for any existing account that does not have one yet
insert into public.profiles (id, email, store_name, whatsapp_phone, category, state_region)
select u.id,
       u.email,
       u.raw_user_meta_data ->> 'store_name',
       u.raw_user_meta_data ->> 'whatsapp_phone',
       u.raw_user_meta_data ->> 'category',
       u.raw_user_meta_data ->> 'state_region'
from auth.users u
on conflict (id) do nothing;

-- Create a profile automatically whenever someone registers
create or replace function public.gomarket_handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, store_name, whatsapp_phone, category, state_region)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'store_name',
    new.raw_user_meta_data ->> 'whatsapp_phone',
    new.raw_user_meta_data ->> 'category',
    new.raw_user_meta_data ->> 'state_region'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists gomarket_on_auth_user_created on auth.users;
create trigger gomarket_on_auth_user_created
  after insert on auth.users
  for each row execute function public.gomarket_handle_new_user();


-- Remove any older, looser rules on these tables first. Supabase combines
-- rules with OR, so one old "allow everyone" rule would undo the lock-down.
do $$
declare pol record;
begin
  for pol in
    select schemaname, tablename, policyname
    from pg_policies
    where schemaname = 'public' and tablename in ('profiles', 'products', 'reviews')
  loop
    execute format('drop policy if exists %I on %I.%I', pol.policyname, pol.schemaname, pol.tablename);
  end loop;
end $$;


-- ---------------------------------------------------------------------
-- 2. HELPER CHECKS
-- ---------------------------------------------------------------------

-- Is the person making this request an active admin?
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid()
      and p.role = 'admin'
      and coalesce(p.status, 'active') = 'active'
  );
$$;

-- Is this account allowed to sell? (not suspended)
create or replace function public.is_active_user(uid text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select not exists (
    select 1 from public.profiles p
    where p.id::text = uid
      and p.status in ('suspended', 'deleted')
  );
$$;

grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.is_active_user(text) to anon, authenticated;


-- ---------------------------------------------------------------------
-- 3. PROFILE RULES
-- ---------------------------------------------------------------------
alter table public.profiles enable row level security;

drop policy if exists "profiles: read own or admin"   on public.profiles;
drop policy if exists "profiles: insert own"          on public.profiles;
drop policy if exists "profiles: update own or admin" on public.profiles;
drop policy if exists "profiles: admin delete"        on public.profiles;

create policy "profiles: read own or admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());

create policy "profiles: insert own" on public.profiles
  for insert with check (id = auth.uid());

create policy "profiles: update own or admin" on public.profiles
  for update using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

create policy "profiles: admin delete" on public.profiles
  for delete using (public.is_admin());

-- Sellers can edit their store details, but NOT their own role, status or
-- KYC result. Only admins (or you, in the SQL editor) can change those.
-- (not security definer on purpose: it must see who is really calling)
create or replace function public.gomarket_guard_profile()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user in ('anon', 'authenticated') and not public.is_admin() then
    new.role       := old.role;
    new.status     := old.status;
    new.kyc_status := old.kyc_status;
  end if;
  return new;
end;
$$;

drop trigger if exists gomarket_guard_profile on public.profiles;
create trigger gomarket_guard_profile
  before update on public.profiles
  for each row execute function public.gomarket_guard_profile();

-- Safe public view of seller contact details (no email / ID numbers),
-- only for sellers who are not suspended.
create or replace view public.public_vendor_profiles
with (security_invoker = false) as
  select id, store_name, whatsapp_phone, state_region, kyc_status
  from public.profiles
  where coalesce(status, 'active') = 'active';

grant select on public.public_vendor_profiles to anon, authenticated;


-- ---------------------------------------------------------------------
-- 4. PRODUCT (LISTING) RULES
-- ---------------------------------------------------------------------
alter table public.products
  add column if not exists vendor_id     uuid references auth.users (id) on delete cascade,
  add column if not exists is_sponsored  boolean default false,
  add column if not exists is_featured   boolean default false,
  add column if not exists is_flash_sale boolean default false,
  add column if not exists is_flagged    boolean default false,
  add column if not exists views_count   integer default 0;

alter table public.products enable row level security;

drop policy if exists "products: public read active sellers" on public.products;
drop policy if exists "products: vendor insert own"          on public.products;
drop policy if exists "products: vendor update own"          on public.products;
drop policy if exists "products: vendor delete own"          on public.products;

-- Everyone can see listings, except those of suspended sellers.
-- Sellers always see their own; admins see everything.
create policy "products: public read active sellers" on public.products
  for select using (
    vendor_id is null
    or public.is_active_user(vendor_id::text)
    or vendor_id::text = auth.uid()::text
    or public.is_admin()
  );

create policy "products: vendor insert own" on public.products
  for insert with check (
    (vendor_id::text = auth.uid()::text and public.is_active_user(auth.uid()::text))
    or public.is_admin()
  );

create policy "products: vendor update own" on public.products
  for update using (
    (vendor_id::text = auth.uid()::text and public.is_active_user(auth.uid()::text))
    or public.is_admin()
  )
  with check (
    (vendor_id::text = auth.uid()::text and public.is_active_user(auth.uid()::text))
    or public.is_admin()
  );

create policy "products: vendor delete own" on public.products
  for delete using (
    (vendor_id::text = auth.uid()::text and public.is_active_user(auth.uid()::text))
    or public.is_admin()
  );

-- Sellers cannot make their own listings Sponsored / Flash / Featured,
-- clear a flag, fake view counts, or move a listing to another seller.
-- (not security definer on purpose: it must see who is really calling)
create or replace function public.gomarket_guard_product()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user in ('anon', 'authenticated') and not public.is_admin() then
    if tg_op = 'INSERT' then
      new.is_sponsored  := false;
      new.is_featured   := false;
      new.is_flash_sale := false;
      new.is_flagged    := false;
      new.views_count   := 0;
    else
      new.vendor_id     := old.vendor_id;
      new.is_sponsored  := old.is_sponsored;
      new.is_featured   := old.is_featured;
      new.is_flash_sale := old.is_flash_sale;
      new.is_flagged    := old.is_flagged;
      new.views_count   := old.views_count;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists gomarket_guard_product on public.products;
create trigger gomarket_guard_product
  before insert or update on public.products
  for each row execute function public.gomarket_guard_product();

-- Count a product view (visitors can call this, but cannot edit products)
drop function if exists public.increment_product_views(uuid);
drop function if exists public.increment_product_views(bigint);
drop function if exists public.increment_product_views(integer);
create or replace function public.increment_product_views(row_id text)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.products
  set views_count = coalesce(views_count, 0) + 1
  where id::text = row_id;
$$;

grant execute on function public.increment_product_views(text) to anon, authenticated;


-- ---------------------------------------------------------------------
-- 5. REVIEWS
-- ---------------------------------------------------------------------
create table if not exists public.reviews (
  id            uuid primary key default gen_random_uuid(),
  product_id    text,
  vendor_id     text,
  rating        integer not null,
  comment       text,
  reviewer_name text,
  created_at    timestamptz not null default now()
);

alter table public.reviews enable row level security;

drop policy if exists "reviews: public read"  on public.reviews;
drop policy if exists "reviews: anyone add"   on public.reviews;
drop policy if exists "reviews: admin manage" on public.reviews;

create policy "reviews: public read" on public.reviews
  for select using (true);

create policy "reviews: anyone add" on public.reviews
  for insert with check (
    rating between 1 and 5
    and coalesce(length(comment), 0) <= 1000
    and coalesce(length(reviewer_name), 0) <= 80
  );

create policy "reviews: admin manage" on public.reviews
  for delete using (public.is_admin());


-- ---------------------------------------------------------------------
-- 6. ADMIN: SUSPEND / RESTORE AN ACCOUNT
-- ---------------------------------------------------------------------
-- Suspending: marks the profile suspended, blocks login, signs the user
-- out everywhere, and (through the rules above) hides their listings.
-- Restoring undoes all of that.
create or replace function public.admin_set_account_status(target_user uuid, new_status text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Only admins can change account status';
  end if;
  if target_user = auth.uid() then
    raise exception 'You cannot suspend your own account';
  end if;
  if new_status not in ('active', 'suspended') then
    raise exception 'Status must be active or suspended';
  end if;

  update public.profiles set status = new_status where id = target_user;

  if new_status = 'suspended' then
    update auth.users set banned_until = now() + interval '100 years' where id = target_user;
    delete from auth.sessions where user_id = target_user;
  else
    update auth.users set banned_until = null where id = target_user;
  end if;
end;
$$;

revoke execute on function public.admin_set_account_status(uuid, text) from public, anon;
grant execute on function public.admin_set_account_status(uuid, text) to authenticated;
