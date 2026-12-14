-- JGT security hardening: server-authoritative quiz records and trusted event writes.
-- Apply only after review in a disposable/staging Supabase project.
-- This migration is additive and does not alter existing production tables.

-- Learners may read their own attempts, but cannot write fabricated scores directly.
revoke insert, update, delete on public.jgt_activity_attempts from authenticated;
grant select on public.jgt_activity_attempts to authenticated;

create or replace function public.jgt_submit_day_one_quiz(
  p_level text,
  p_answers integer[]
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_user_id uuid := auth.uid();
  v_key integer[];
  v_score integer := 0;
  v_index integer;
  v_attempt_id uuid;
  v_has_paid_access boolean := false;
  v_has_pilot_access boolean := false;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;
  if p_level is null
     or p_level not in ('beginner','intermediate','advanced')
     or p_answers is null
     or array_ndims(p_answers) <> 1
     or cardinality(p_answers) <> 3
     or exists (select 1 from unnest(p_answers) as answer(value) where answer.value < 0 or answer.value > 2) then
    raise exception 'Invalid quiz submission';
  end if;

  select exists (
    select 1 from public.profiles p
    where p.id = v_user_id
      and p.membership_status = 'active'
      and (p.membership_plan in ('complete','lifetime') or p.membership_plan = p_level)
  ) into v_has_paid_access;

  select exists (
    select 1 from public.jgt_pilot_entitlements e
    where e.user_id = v_user_id
      and e.revoked_at is null
      and e.starts_at <= now()
      and e.ends_at > now()
      and p_level = any(e.allowed_levels)
  ) into v_has_pilot_access;

  if not v_has_paid_access and not v_has_pilot_access then
    raise exception 'Active JGT learning access required';
  end if;

  v_key := case p_level
    when 'beginner' then array[1,0,1]
    when 'intermediate' then array[0,1,0]
    else array[1,0,2]
  end;

  for v_index in 1..3 loop
    if p_answers[v_index] = v_key[v_index] then
      v_score := v_score + 1;
    end if;
  end loop;

  insert into public.jgt_activity_attempts (
    user_id, theme_day, activity_key, learning_level, answer,
    is_correct, score, feedback
  ) values (
    v_user_id, 1, 'food-culture-quiz', p_level,
    jsonb_build_object('selected', to_jsonb(p_answers)),
    v_score = 3, (v_score::numeric / 3) * 100,
    jsonb_build_object('correct_count', v_score, 'total', 3)
  ) returning id into v_attempt_id;

  insert into public.jgt_learning_events (
    user_id, theme_day, event_type, event_data
  ) values (
    v_user_id, 1, 'quiz_submitted',
    jsonb_build_object('learning_level', p_level, 'score_percent', (v_score::numeric / 3) * 100)
  );

  return jsonb_build_object(
    'attempt_id', v_attempt_id,
    'correct_count', v_score,
    'total', 3,
    'score_percent', (v_score::numeric / 3) * 100
  );
end;
$$;

revoke all on function public.jgt_submit_day_one_quiz(text, integer[]) from public, anon;
grant execute on function public.jgt_submit_day_one_quiz(text, integer[]) to authenticated;

-- Client sessions must not be able to manufacture engagement totals.
-- Trusted server functions may write these records after validating an action.
revoke insert, update, delete on public.jgt_learning_events from authenticated;
grant select on public.jgt_learning_events to authenticated;

-- Feedback is learner-authored and remains insertable by its owner.
-- Admin review continues to use the app_metadata-protected RLS policy.
