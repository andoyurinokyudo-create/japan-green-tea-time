-- Account-synced writing drafts for the JGT 28-theme learning journey.
-- Additive only. Apply to a disposable/staging Supabase database first.
-- This migration has not been applied to Production.

create table if not exists public.jgt_writing_drafts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  theme_day integer not null check (theme_day between 1 and 28),
  learning_level text not null check (learning_level in ('beginner','intermediate','advanced')),
  draft_text text not null default '',
  updated_at timestamptz not null default now(),
  unique(user_id, theme_day, learning_level)
);

create index if not exists jgt_writing_drafts_user_updated_idx
  on public.jgt_writing_drafts(user_id, updated_at desc);

alter table public.jgt_writing_drafts enable row level security;

drop policy if exists "Learners manage their own JGT writing drafts" on public.jgt_writing_drafts;
create policy "Learners manage their own JGT writing drafts"
  on public.jgt_writing_drafts for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

grant select, insert, update, delete on public.jgt_writing_drafts to authenticated;
