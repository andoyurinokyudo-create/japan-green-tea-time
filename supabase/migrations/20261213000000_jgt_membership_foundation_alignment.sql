-- JGT membership foundation alignment.
-- Adds a saved plan preference without granting paid access.
-- Safe for existing rows; no account or learning records are deleted.

alter table public.profiles
  add column if not exists selected_plan text;

alter table public.profiles
  drop constraint if exists profiles_membership_plan_check;

alter table public.profiles
  add constraint profiles_membership_plan_check
  check (membership_plan is null or membership_plan in ('beginner','intermediate','advanced','complete','lifetime'));

alter table public.profiles
  drop constraint if exists profiles_selected_plan_check;

alter table public.profiles
  add constraint profiles_selected_plan_check
  check (selected_plan is null or selected_plan in ('beginner','intermediate','advanced','complete','lifetime'));

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  requested_plan text;
begin
  requested_plan := lower(coalesce(new.raw_user_meta_data ->> 'selected_plan', ''));
  if requested_plan not in ('beginner','intermediate','advanced','complete','lifetime') then
    requested_plan := null;
  end if;
  insert into public.profiles(id, email, selected_plan)
  values (new.id, new.email, requested_plan)
  on conflict (id) do update
    set email = excluded.email,
        selected_plan = coalesce(excluded.selected_plan, public.profiles.selected_plan);
  return new;
end;
$function$;

drop policy if exists "Members read own profile" on public.profiles;
create policy "Members read own profile"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "Members read own progress" on public.lesson_progress;
create policy "Members read own progress"
  on public.lesson_progress for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Members insert own progress" on public.lesson_progress;
create policy "Members insert own progress"
  on public.lesson_progress for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Members update own progress" on public.lesson_progress;
create policy "Members update own progress"
  on public.lesson_progress for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
