-- Migration: Create public.orders table for HDE Software Studio inquiries
-- Follows Supabase RLS security & Postgres best practices

create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  client_name text not null default '',
  client_email text not null,
  client_phone text not null default '',
  timeline text not null default 'Standard (3-6 Weeks)',
  selected_apps text[] not null default '{}',
  scopes text[] not null default '{}',
  description text not null default '',
  spec_text text not null default '',
  status text not null default 'submitted'
    check (status in ('submitted', 'in_review', 'accepted', 'declined', 'completed', 'withdrawn')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Composite index for per-user RLS lookups ordered by newest first
create index if not exists orders_user_id_created_at_idx
  on public.orders (user_id, created_at desc);

-- Keep updated_at current on row modification (SECURITY INVOKER)
create or replace function public.set_orders_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
  before update on public.orders
  for each row
  execute function public.set_orders_updated_at();

-- Enable Row Level Security (mandatory for exposed public schema)
alter table public.orders enable row level security;

-- Grant explicit Data API permissions
grant usage on schema public to anon, authenticated;
grant insert on table public.orders to anon;
grant select, insert, update, delete on table public.orders to authenticated;

-- Authenticated users can read only their own orders
drop policy if exists "orders_select_own" on public.orders;
create policy "orders_select_own"
  on public.orders
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Authenticated users can insert orders owned by themselves
drop policy if exists "orders_insert_own" on public.orders;
create policy "orders_insert_own"
  on public.orders
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- Public homepage visitors can submit guest inquiries (INSERT only, no SELECT/UPDATE/DELETE)
drop policy if exists "orders_insert_guest" on public.orders;
create policy "orders_insert_guest"
  on public.orders
  for insert
  to anon
  with check (user_id is null);

-- Authenticated users can update only their own orders (both USING and WITH CHECK)
drop policy if exists "orders_update_own" on public.orders;
create policy "orders_update_own"
  on public.orders
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Authenticated users can delete only their own orders
drop policy if exists "orders_delete_own" on public.orders;
create policy "orders_delete_own"
  on public.orders
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);
