-- JGT pilot allocation: enforce cohort caps atomically inside the database.
-- This prevents simultaneous administrator actions from exceeding a wave's capacity.
create or replace function public.jgt_allocate_pilot_place(
  p_application_id uuid,
  p_wave smallint
)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_profile_id uuid;
  v_email text;
  v_status text;
  v_capacity integer;
  v_current_count integer;
  v_starts_at timestamptz := now();
begin
  if (auth.jwt() -> 'app_metadata' ->> 'role') is distinct from 'jgt_admin' then
    raise exception 'JGT administrator access required';
  end if;
  if p_wave is null or p_wave not in (1,2,3) then
    raise exception 'Invalid invitation wave';
  end if;

  -- Serialise allocations within each wave so capacity cannot race.
  perform pg_advisory_xact_lock(hashtext('jgt-pilot-wave-' || p_wave::text));

  select email, status into v_email, v_status
  from public.jgt_pilot_applications
  where id = p_application_id
  for update;

  if v_email is null then
    raise exception 'Application not found';
  end if;
  if v_status <> 'applied' then
    raise exception 'Application has already been processed';
  end if;

  select p.id into v_profile_id
  from public.profiles p
  join auth.users u on u.id = p.id
  where lower(p.email) = lower(v_email)
    and u.email_confirmed_at is not null
  limit 1;

  if v_profile_id is null then
    raise exception 'Applicant must create and confirm a JGT account first';
  end if;

  if exists (
    select 1 from public.jgt_pilot_entitlements
    where user_id = v_profile_id
      and revoked_at is null
      and ends_at > v_starts_at
  ) then
    raise exception 'Learner already has an active pilot entitlement';
  end if;

  v_capacity := case p_wave when 1 then 20 when 2 then 30 else 50 end;

  select count(*)::integer into v_current_count
  from public.jgt_pilot_entitlements
  where cohort_wave = p_wave
    and revoked_at is null
    and ends_at > v_starts_at;

  if v_current_count >= v_capacity then
    raise exception 'Invitation wave has reached its place limit';
  end if;

  insert into public.jgt_pilot_entitlements (
    user_id, application_id, cohort_wave, allowed_levels, starts_at, ends_at, revoked_at
  ) values (
    v_profile_id, p_application_id, p_wave,
    array['beginner','intermediate','advanced']::text[],
    v_starts_at, v_starts_at + interval '30 days', null
  )
  on conflict (user_id) do update set
    application_id = excluded.application_id,
    cohort_wave = excluded.cohort_wave,
    allowed_levels = excluded.allowed_levels,
    starts_at = excluded.starts_at,
    ends_at = excluded.ends_at,
    revoked_at = null;

  update public.jgt_pilot_applications
  set status = 'invited', reviewed_at = v_starts_at
  where id = p_application_id;

  return v_profile_id;
end;
$$;

revoke all on function public.jgt_allocate_pilot_place(uuid, smallint) from public, anon;
grant execute on function public.jgt_allocate_pilot_place(uuid, smallint) to authenticated;
