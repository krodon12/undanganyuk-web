-- ============================================================
-- Phase 2 — Supabase foundation: profiles + invitations core
-- Jalankan di Supabase SQL Editor (atau supabase db push)
-- ============================================================

-- 1. profiles (extend auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text not null,
  plan text not null default 'free' check (plan in ('free','premium','business')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_profiles_email on public.profiles (email);

-- auto-create profile saat user register
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- updated_at otomatis
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

-- 2. invitations (core Phase 2 — minimal; events/sections menyusul Phase 3-4)
create table public.invitations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  slug text not null unique,
  title text not null,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_invitations_user on public.invitations (user_id);
create index idx_invitations_slug on public.invitations (slug);

create trigger invitations_set_updated_at
  before update on public.invitations
  for each row execute procedure public.set_updated_at();

-- ============================================================
-- RLS
-- ============================================================
alter table public.profiles enable row level security;
alter table public.invitations enable row level security;

-- profiles: user hanya bisa lihat/edit miliknya sendiri
create policy "users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- invitations: owner-only CRUD
create policy "users can view own invitations"
  on public.invitations for select
  using (auth.uid() = user_id);

create policy "users can insert own invitations"
  on public.invitations for insert
  with check (auth.uid() = user_id);

create policy "users can update own invitations"
  on public.invitations for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "users can delete own invitations"
  on public.invitations for delete
  using (auth.uid() = user_id);
