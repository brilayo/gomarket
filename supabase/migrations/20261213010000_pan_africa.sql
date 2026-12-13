-- =====================================================================
-- goMarket: support every African country
--
-- Run this AFTER 20261213000000_security_lockdown.sql.
-- Safe to run more than once.
--
-- What it does:
--   1. Adds a "country" column (two-letter code such as NG, GH, KE) to
--      listings and seller profiles. Everything that already exists is
--      marked as Nigeria (NG), so nothing changes for current listings.
--   2. Makes sure every listing has a currency code (NGN, GHS, KES...).
--   3. Tidies the old "FCT - Abuja" spelling so the state filter matches.
--   4. Saves the country a seller picks when they register.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. LISTINGS
-- ---------------------------------------------------------------------
alter table public.products
  add column if not exists country  text,
  add column if not exists currency text;

update public.products set country = 'NG' where country is null or country = '';
update public.products set country = upper(country) where country <> upper(country);

alter table public.products alter column country set default 'NG';
alter table public.products alter column country set not null;

alter table public.products drop constraint if exists products_country_format;
alter table public.products
  add constraint products_country_format check (country ~ '^[A-Z]{2}$');

-- Older listings stored the Naira sign or nothing at all.
update public.products
set currency = 'NGN'
where country = 'NG' and (currency is null or currency in ('', '₦', 'N', 'NGN'));

update public.products
set location = 'FCT Abuja'
where country = 'NG' and location in ('FCT - Abuja', 'Abuja', 'FCT');

create index if not exists products_country_location_idx
  on public.products (country, location);


-- ---------------------------------------------------------------------
-- 2. SELLER PROFILES
-- ---------------------------------------------------------------------
alter table public.profiles
  add column if not exists country text default 'NG';

update public.profiles p
set country = upper(u.raw_user_meta_data ->> 'country')
from auth.users u
where u.id = p.id
  and p.country is distinct from upper(u.raw_user_meta_data ->> 'country')
  and (u.raw_user_meta_data ->> 'country') ~* '^[a-z]{2}$';

update public.profiles set country = 'NG' where country is null or country = '';

update public.profiles
set state_region = 'FCT Abuja'
where country = 'NG' and state_region in ('FCT - Abuja', 'Abuja', 'FCT');


-- New sign-ups: also copy the country they picked on the register page.
create or replace function public.gomarket_handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, store_name, whatsapp_phone, category, state_region, country)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'store_name',
    new.raw_user_meta_data ->> 'whatsapp_phone',
    new.raw_user_meta_data ->> 'category',
    new.raw_user_meta_data ->> 'state_region',
    coalesce(upper(nullif(new.raw_user_meta_data ->> 'country', '')), 'NG')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;


-- Public seller details now include the country (still no email / ID numbers).
create or replace view public.public_vendor_profiles
with (security_invoker = false) as
  select id, store_name, whatsapp_phone, state_region, kyc_status, country
  from public.profiles
  where coalesce(status, 'active') = 'active';

grant select on public.public_vendor_profiles to anon, authenticated;
