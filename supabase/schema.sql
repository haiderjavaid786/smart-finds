-- Smart Finds database schema. Run once in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 email text,
 created_at timestamptz not null default now()
);
create table if not exists public.products (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 slug text unique not null,
 category text not null,
 description text not null,
 image_url text,
 affiliate_url text,
 price numeric(10,2) check (price is null or price >= 0),
 currency text not null default 'USD',
 featured boolean not null default false,
 published boolean not null default false,
 created_at timestamptz not null default now()
);
create table if not exists public.saved_products (
 user_id uuid not null references auth.users(id) on delete cascade,
 product_id uuid not null references public.products(id) on delete cascade,
 created_at timestamptz not null default now(),
 primary key(user_id,product_id)
);

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.saved_products enable row level security;

drop policy if exists "Profiles are readable by owner" on public.profiles;
create policy "Profiles are readable by owner" on public.profiles for select to authenticated using (auth.uid()=id);
drop policy if exists "Profiles are updateable by owner" on public.profiles;
create policy "Profiles are updateable by owner" on public.profiles for update to authenticated using (auth.uid()=id) with check (auth.uid()=id);

drop policy if exists "Published products are public" on public.products;
create policy "Published products are public" on public.products for select to anon,authenticated using (published=true);

drop policy if exists "Users manage their own saved finds" on public.saved_products;
create policy "Users manage their own saved finds" on public.saved_products for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
 insert into public.profiles(id,email) values(new.id,new.email)
 on conflict(id) do update set email=excluded.email;
 return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Optional sample records. They are editorial placeholders, not real products or endorsements.
insert into public.products(name,slug,category,description,featured,published)
values
 ('Everyday Kitchen Helpers','everyday-kitchen-helpers','Home & Kitchen','A collection of practical tools designed to make everyday kitchen tasks easier.',true,true),
 ('Smart Tech Essentials','smart-tech-essentials','Smart Tech','Useful technology accessories selected for convenience and everyday use.',false,true),
 ('Simple Home Organizers','simple-home-organizers','Home & Living','Clever organization ideas to help make your space work better.',false,true)
on conflict(slug) do nothing;
