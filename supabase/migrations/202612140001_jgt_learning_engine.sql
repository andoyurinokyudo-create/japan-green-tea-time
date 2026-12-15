-- JGT learning engine foundation
-- Additive migration: preserves existing profiles and lesson_progress tables.
-- Apply to a non-production Supabase environment first; review before production.

create table if not exists public.jgt_activity_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  theme_day integer not null check (theme_day between 1 and 28),
  activity_key text not null,
  learning_level text not null check (learning_level in ('beginner','intermediate','advanced')),
  answer jsonb not null default '{}'::jsonb,
  is_correct boolean,
  score numeric(5,2),
  feedback jsonb not null default '{}'::jsonb,
  attempted_at timestamptz not null default now()
);

create index if not exists jgt_activity_attempts_user_day_idx
  on public.jgt_activity_attempts(user_id, theme_day, attempted_at desc);

create table if not exists public.jgt_vocabulary_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  theme_day integer check (theme_day between 1 and 28),
  japanese text not null,
  reading text,
  romaji text,
  meaning text not null,
  example_japanese text,
  example_translation text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, japanese, meaning)
);

create index if not exists jgt_vocabulary_items_user_idx
  on public.jgt_vocabulary_items(user_id, updated_at desc);

create table if not exists public.jgt_vocabulary_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  vocabulary_item_id uuid not null references public.jgt_vocabulary_items(id) on delete cascade,
  confidence smallint not null check (confidence between 0 and 5),
  reviewed_at timestamptz not null default now(),
  next_review_at timestamptz not null,
  response text
);

create index if not exists jgt_vocabulary_reviews_due_idx
  on public.jgt_vocabulary_reviews(user_id, next_review_at);

create table if not exists public.jgt_activity_completion (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  theme_day integer not null check (theme_day between 1 and 28),
  activity_key text not null,
  learning_level text not null check (learning_level in ('beginner','intermediate','advanced')),
  completed_at timestamptz not null default now(),
  unique(user_id, theme_day, activity_key, learning_level)
);

create index if not exists jgt_activity_completion_user_idx
  on public.jgt_activity_completion(user_id, theme_day);

alter table public.jgt_activity_attempts enable row level security;
alter table public.jgt_vocabulary_items enable row level security;
alter table public.jgt_vocabulary_reviews enable row level security;
alter table public.jgt_activity_completion enable row level security;

drop policy if exists "Members manage own activity attempts" on public.jgt_activity_attempts;
create policy "Members manage own activity attempts"
  on public.jgt_activity_attempts for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Members manage own vocabulary" on public.jgt_vocabulary_items;
create policy "Members manage own vocabulary"
  on public.jgt_vocabulary_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Members manage own vocabulary reviews" on public.jgt_vocabulary_reviews;
create policy "Members manage own vocabulary reviews"
  on public.jgt_vocabulary_reviews for all
  using (
    auth.uid() = user_id
    and exists (
      select 1 from public.jgt_vocabulary_items v
      where v.id = vocabulary_item_id and v.user_id = auth.uid()
    )
  )
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.jgt_vocabulary_items v
      where v.id = vocabulary_item_id and v.user_id = auth.uid()
    )
  );

drop policy if exists "Members manage own activity completion" on public.jgt_activity_completion;
create policy "Members manage own activity completion"
  on public.jgt_activity_completion for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);


grant select, insert, update, delete on public.jgt_activity_attempts to authenticated;
grant select, insert, update, delete on public.jgt_vocabulary_items to authenticated;
grant select, insert, update, delete on public.jgt_vocabulary_reviews to authenticated;
grant select, insert, update, delete on public.jgt_activity_completion to authenticated;
