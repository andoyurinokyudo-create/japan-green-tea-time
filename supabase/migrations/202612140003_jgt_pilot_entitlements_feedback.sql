-- JGT Founding Students trial access, engagement events and feedback.
-- Additive. Apply only after reviewing in a non-production Supabase project.
create table if not exists public.jgt_pilot_entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  application_id uuid references public.jgt_pilot_applications(id) on delete set null,
  cohort_wave smallint not null check (cohort_wave between 1 and 3),
  allowed_levels text[] not null default array['beginner','intermediate','advanced']::text[],
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  check (ends_at > starts_at),
  check (cardinality(allowed_levels) between 1 and 3),
  check (allowed_levels <@ array['beginner','intermediate','advanced']::text[]),
  unique(user_id)
);
create index if not exists jgt_pilot_entitlements_active_idx
  on public.jgt_pilot_entitlements(user_id, starts_at, ends_at) where revoked_at is null;
alter table public.jgt_pilot_entitlements enable row level security;
drop policy if exists "Learners read own pilot entitlement" on public.jgt_pilot_entitlements;
create policy "Learners read own pilot entitlement"
  on public.jgt_pilot_entitlements for select to authenticated
  using (auth.uid() = user_id);
revoke all on public.jgt_pilot_entitlements from anon, authenticated;
grant select on public.jgt_pilot_entitlements to authenticated;

create table if not exists public.jgt_learning_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  theme_day integer check (theme_day between 1 and 28),
  event_type text not null check (event_type in ('lesson_opened','lesson_completed','activity_completed','quiz_submitted','feedback_submitted')),
  event_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists jgt_learning_events_user_created_idx
  on public.jgt_learning_events(user_id, created_at desc);
alter table public.jgt_learning_events enable row level security;
drop policy if exists "Learners read own learning events" on public.jgt_learning_events;
create policy "Learners read own learning events"
  on public.jgt_learning_events for select to authenticated
  using (auth.uid() = user_id);
drop policy if exists "Learners add own learning events" on public.jgt_learning_events;
create policy "Learners add own learning events"
  on public.jgt_learning_events for insert to authenticated
  with check (auth.uid() = user_id);
grant select, insert on public.jgt_learning_events to authenticated;

create table if not exists public.jgt_pilot_feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  theme_day integer check (theme_day between 1 and 28),
  feedback_type text not null check (feedback_type in ('lesson','first_impressions','day_7','day_21','day_30')),
  rating smallint check (rating between 1 and 5),
  most_valuable text,
  difficult text,
  improvement text,
  willingness_level boolean,
  willingness_complete boolean,
  created_at timestamptz not null default now()
);
create index if not exists jgt_pilot_feedback_user_created_idx
  on public.jgt_pilot_feedback(user_id, created_at desc);
alter table public.jgt_pilot_feedback enable row level security;
drop policy if exists "Learners read own pilot feedback" on public.jgt_pilot_feedback;
create policy "Learners read own pilot feedback"
  on public.jgt_pilot_feedback for select to authenticated
  using (auth.uid() = user_id);
drop policy if exists "Learners submit own pilot feedback" on public.jgt_pilot_feedback;
create policy "Learners submit own pilot feedback"
  on public.jgt_pilot_feedback for insert to authenticated
  with check (auth.uid() = user_id);
grant select, insert on public.jgt_pilot_feedback to authenticated;

-- No anonymous access to entitlements, event data, or learner feedback.
-- Cohort assignment and entitlement creation are administrator-only operations.


-- Only trusted Auth app_metadata administrators can allocate/revoke pilot access.
grant insert, update, delete on public.jgt_pilot_entitlements to authenticated;
drop policy if exists "JGT administrators manage pilot entitlements" on public.jgt_pilot_entitlements;
create policy "JGT administrators manage pilot entitlements"
  on public.jgt_pilot_entitlements for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'jgt_admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'jgt_admin');


grant select on public.jgt_learning_events to authenticated;
drop policy if exists "JGT administrators review learning events" on public.jgt_learning_events;
create policy "JGT administrators review learning events"
  on public.jgt_learning_events for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'jgt_admin');

grant select on public.jgt_pilot_feedback to authenticated;
drop policy if exists "JGT administrators review pilot feedback" on public.jgt_pilot_feedback;
create policy "JGT administrators review pilot feedback"
  on public.jgt_pilot_feedback for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'jgt_admin');


-- Return only the matching profile UUID to a trusted pilot administrator.
-- Avoid granting broad administrator SELECT access to the profiles table.
create or replace function public.jgt_find_profile_id_by_email(target_email text)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if (auth.jwt() -> 'app_metadata' ->> 'role') is distinct from 'jgt_admin' then
    raise exception 'JGT administrator access required';
  end if;
  return (
    select p.id
    from public.profiles p
    where lower(p.email) = lower(target_email)
    limit 1
  );
end;
$$;
revoke all on function public.jgt_find_profile_id_by_email(text) from public, anon;
grant execute on function public.jgt_find_profile_id_by_email(text) to authenticated;
