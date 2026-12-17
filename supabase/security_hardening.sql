-- Smart Finds security hardening.
-- Run this migration in Supabase SQL Editor after reviewing it.
-- No bank/payout data is stored in this application database.

begin;

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.saved_products enable row level security;

-- Remove broad/legacy policies and recreate least-privilege policies.
drop policy if exists "Profiles are readable by owner" on public.profiles;
drop policy if exists "Profiles are updateable by owner" on public.profiles;
drop policy if exists "Published products are public" on public.products;
drop policy if exists "Users manage their own saved finds" on public.saved_products;

drop policy if exists "profile_select_own" on public.profiles;
create policy "profile_select_own"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "product_select_published" on public.products;
create policy "product_select_published"
  on public.products for select to anon, authenticated
  using (published = true);

drop policy if exists "saved_select_own" on public.saved_products;
create policy "saved_select_own"
  on public.saved_products for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "saved_insert_own" on public.saved_products;
create policy "saved_insert_own"
  on public.saved_products for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "saved_delete_own" on public.saved_products;
create policy "saved_delete_own"
  on public.saved_products for delete to authenticated
  using ((select auth.uid()) = user_id);

-- Remove table-wide grants, then give only the operations the app needs.
revoke all on table public.profiles from anon, authenticated;
revoke all on table public.products from anon, authenticated;
revoke all on table public.saved_products from anon, authenticated;

grant usage on schema public to anon, authenticated;
grant select on table public.profiles to authenticated;
grant select on table public.products to anon, authenticated;
grant select, insert, delete on table public.saved_products to authenticated;

-- Prevent direct API/RPC execution of privileged helper functions.
-- The auth trigger continues to fire on auth.users inserts; callers cannot invoke
-- the trigger helper as an ordinary RPC function.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;

-- Helpful indexes for common, policy-filtered queries.
create index if not exists products_published_created_at_idx
  on public.products (published, created_at desc);
create index if not exists saved_products_user_created_at_idx
  on public.saved_products (user_id, created_at desc);

commit;

-- Important operational settings are configured in Supabase Dashboard:
-- Auth > Providers: require email confirmation.
-- Auth > Security and Protection: enable leaked-password protection,
-- configure CAPTCHA/rate limits, and set a minimum password length of 12.
-- Enable MFA for owner/admin accounts if/when an owner-only admin panel is introduced.
-- Never expose the service_role key in NEXT_PUBLIC_* variables or browser code.
