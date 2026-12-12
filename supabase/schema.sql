-- Japan Green Tea Time: member foundation
-- Run this in the Supabase SQL Editor for the JGT project.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  membership_plan text check (membership_plan in ('beginner', 'intermediate', 'advanced', 'complete')),
  subscription_status text not null default 'inactive' check (subscription_status in ('inactive', 'active', 'trialing', 'past_due', 'canceled', 'unpaid')),
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  theme_day smallint not null check (theme_day between 1 and 28),
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed')),
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, theme_day)
);

alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;

drop policy if exists "Members can read own profile" on public.profiles;
create policy "Members can read own profile" on public.profiles for select to authenticated using (auth.uid() = id);
drop policy if exists "Members can r¶»§q«^