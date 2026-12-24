-- UG Market Hub initial schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text not null,
 email text not null,
 university_id text not null unique,
 affiliation text not null check (affiliation in ('student','alumni')),
 verification_status text not null default 'pending' check (verification_status in ('pending','verified','rejected')),
 created_at timestamptz not null default now()
);
create table if not exists public.shops (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references public.profiles(id) on delete cascade,
 name text not null,
 slug text not null unique,
 description text default '',
 logo_url text,
 created_at timestamptz not null default now()
);
create table if not exists public.products (
 id uuid primary key default gen_random_uuid(),
 shop_id uuid not null references public.shops(id) on delete cascade,
 title text not null,
 description text default '',
 category text not null,
 price numeric(12,2) not null check(price >= 0),
 image_url text,
 is_available boolean not null default true,
 created_at timestamptz not null default now()
);
create table if not exists public.conversations (
 id uuid primary key default gen_random_uuid(),
 product_id uuid references public.products(id) on delete set null,
 buyer_id uuid not null references public.profiles(id) on delete cascade,
 seller_id uuid not null references public.profiles(id) on delete cascade,
 created_at timestamptz not null default now(),
 unique(product_id,buyer_id,seller_id)
);
create table if not exists public.messages (
 id uuid primary key default gen_random_uuid(),
 conversation_id uuid not null references public.conversations(id) on delete cascade,
 sender_id uuid not null references public.profiles(id) on delete cascade,
 body text not null,
 created_at timestamptz not null default now()
);
create table if not exists public.offers (
 id uuid primary key default gen_random_uuid(),
 conversation_id uuid not null references public.conversations(id) on delete cascade,
 offered_by uuid not null references public.profiles(id) on delete cascade,
 amount numeric(12,2) not null check(amount >= 0),
 status text not null default 'pending' check(status in ('pending','accepted','rejected','countered')),
 created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.shops enable row level security;
alter table public.products enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.offers enable row level security;

-- Profiles: authenticated users can read basic profiles; only owner can update own profile.
create policy "profiles readable to signed in users" on public.profiles for select to authenticated using (true);
create policy "users insert own profile" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "users update own profile" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create policy "shops public read" on public.shops for select using (true);
create policy "verified users create shops" on public.shops for insert to authenticated with check (
 auth.uid() = owner_id and exists(select 1 from public.profiles p where p.id=auth.uid() and p.verification_status='verified')
);
create policy "owners update shops" on public.shops for update to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid());
create policy "owners delete shops" on public.shops for delete to authenticated using(owner_id=auth.uid());

create policy "available products public read" on public.products for select using (is_available = true);
create policy "verified shop owners add products" on public.products for insert to authenticated with check (
 exists(select 1 from public.shops s join public.profiles p on p.id=s.owner_id where s.id=shop_id and s.owner_id=auth.uid() and p.verification_status='verified')
);
create policy "owners update products" on public.products for update to authenticated using (
 exists(select 1 from public.shops s where s.id=shop_id and s.owner_id=auth.uid())
) with check (
 exists(select 1 from public.shops s where s.id=shop_id and s.owner_id=auth.uid())
);
create policy "owners delete products" on public.products for delete to authenticated using (
 exists(select 1 from public.shops s where s.id=shop_id and s.owner_id=auth.uid())
);

create policy "participants read conversations" on public.conversations for select to authenticated using(buyer_id=auth.uid() or seller_id=auth.uid());
create policy "buyer creates conversation" on public.conversations for insert to authenticated with check(buyer_id=auth.uid() and buyer_id<>seller_id);
create policy "participants read messages" on public.messages for select to authenticated using (
 exists(select 1 from public.conversations c where c.id=conversation_id and (c.buyer_id=auth.uid() or c.seller_id=auth.uid()))
);
create policy "participants send messages" on public.messages for insert to authenticated with check (
 sender_id=auth.uid() and exists(select 1 from public.conversations c where c.id=conversation_id and (c.buyer_id=auth.uid() or c.seller_id=auth.uid()))
);
create policy "participants read offers" on public.offers for select to authenticated using (
 exists(select 1 from public.conversations c where c.id=conversation_id and (c.buyer_id=auth.uid() or c.seller_id=auth.uid()))
);
create policy "participants create offers" on public.offers for insert to authenticated with check (
 offered_by=auth.uid() and exists(select 1 from public.conversations c where c.id=conversation_id and (c.buyer_id=auth.uid() or c.seller_id=auth.uid()))
);
create policy "participants update offers" on public.offers for update to authenticated using (
 exists(select 1 from public.conversations c where c.id=conversation_id and (c.buyer_id=auth.uid() or c.seller_id=auth.uid()))
);

-- Enable Realtime for live messaging. If already added, ignore duplicate publication errors.
alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.offers;

-- IMPORTANT: do not store MIS Web PINs or university passwords.
-- Verification status must be changed by a trusted admin after an approved manual/official check.
