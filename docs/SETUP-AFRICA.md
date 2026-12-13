# goMarket for all of Africa: setup

This update lets buyers and sellers use goMarket in all 54 African countries.
It keeps the same look. Only the "NG" badge changed to "AFRICA".

## What changed

- **Country picker.** Buyers pick a country (or "All of Africa") on the home
  page, then a state, region, county or province. On a first visit the site
  guesses the country from the buyer's phone or computer time zone, and it
  remembers their choice.
- **Sellers pick their country** when they register, and on each listing.
  The region list changes to match the country (36 states + FCT for Nigeria,
  47 counties for Kenya, 16 regions for Ghana, and so on).
- **Local currency.** Each listing shows its own currency: ₦ for Nigeria,
  KSh for Kenya, GH₵ for Ghana, R for South Africa, CFA for West African
  franc countries, and so on. There is no currency conversion.
- **WhatsApp numbers work everywhere.** A Kenyan seller can type 0712 345 678
  and buyers are sent to +254 712 345 678. Each country's dialing code is
  built in.
- **Brand.** "goMarket NG" and "goMarket Nigeria" are now "goMarket".

## What you need to do (about 5 minutes)

1. Run the security update first, if you have not already
   (see `SETUP-SECURITY.md`).
2. Open your Supabase project, click **SQL Editor**, then **New query**.
3. Open the file `supabase/migrations/20261213010000_pan_africa.sql`, copy
   everything in it, paste it into the editor and click **Run**. It should
   say "Success". It is safe to run twice.

That is all. Every listing and seller you already have is marked as Nigeria,
so nothing changes for them.

## Good to know

- The legal terms on the Info page still say the platform is governed by
  Nigerian law, because that is where the business is based. Check with a
  lawyer before you take payments or sign up sellers in other countries.
- The support email is still `support@gomarket.ng`. If you get a more
  general domain later, change it in the footers and the Info page.
- To add, rename or reorder regions for a country, edit
  `src/lib/countries.ts`.
