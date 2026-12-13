# goMarket security setup (one-time, about 10 minutes)

These steps switch on the new protections. Until you do them, the site still
works, but the database is not locked down.

## Step 1: Run the database security rules

1. Open your project at https://supabase.com/dashboard.
2. In the left menu, click **SQL Editor**, then **New query**.
3. Open the file `supabase/migrations/20261213000000_security_lockdown.sql`
   from this repository, copy everything in it, and paste it into the editor.
4. Click **Run**. You should see "Success. No rows returned".

It is safe to run again if you are not sure it worked.

## Step 2: Make yourself the admin

1. Register on your own site (or use an account you already have).
2. Back in **SQL Editor**, open a new query, paste this, and replace the email
   with the email you log in with:

   ```sql
   update public.profiles
   set role = 'admin'
   where id = (select id from auth.users where email = 'YOUR-EMAIL@example.com');
   ```

3. Click **Run**. It should say "1 row affected". If it says 0, the email does
   not match an account.
4. Go to your site, log in at `/login`, and you will land on the Admin Command
   Center. Nobody else can open it, and there is no admin link on the homepage.

To add another admin later, run the same query with their email. To remove
one, run it again with `'vendor'` instead of `'admin'`.

## Step 3: Set your website settings (Vercel or your host)

In your hosting dashboard (on Vercel: Project > Settings > Environment
Variables), add these and then redeploy:

| Name | What to put | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_ADMIN_WHATSAPP` | Your admin WhatsApp number, country code first, no `+` or spaces | `2348031234567` |
| `NEXT_PUBLIC_DEFAULT_COUNTRY_CODE` | Country code used to fix numbers typed as `0803...` | `234` (Nigeria) |

`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` stay as they are.

## Step 4: Old listings with no owner

Listings created before this update were not linked to any seller account, so
no seller can edit them any more (they still show on the site). You can delete
or edit them from the Admin Command Center, or link them to a seller in the
SQL Editor:

```sql
update public.products
set vendor_id = (select id from auth.users where email = 'seller@example.com')
where vendor_name = 'Their Store Name' and vendor_id is null;
```

## What is protected now

- **Admin page**: needs a real login with the admin role. The old `admin123`
  password is gone. Change your password from Admin > Settings or "Forgot
  password".
- **Seller dashboard**: needs a login. Sellers only see and change their own
  listings. Store name, WhatsApp and state come from their account.
- **Promotions**: only admins can turn on Sponsored, Flash or Featured, clear
  flags, or change view counts. Sellers cannot do it themselves, even with
  technical tricks.
- **Suspend**: blocks the person from logging in, logs them out, and hides all
  their listings. **Restore** undoes it.
- **Private details**: emails and ID numbers are only visible to the account
  owner and admins.
