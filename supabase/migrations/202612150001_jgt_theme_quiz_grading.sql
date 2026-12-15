-- JGT Days 2–28: server-authoritative quiz grading and saved attempts.
-- Additive only. Review and apply to a disposable/staging Supabase project first.
-- This migration does not run automatically and has not been applied to Production.

create or replace function public.jgt_submit_theme_quiz(
  p_theme_day integer,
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
  v_total integer;
  v_index integer;
  v_attempt_id uuid;
  v_has_paid_access boolean := false;
  v_has_pilot_access boolean := false;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;
  if p_theme_day is null or p_theme_day < 2 or p_theme_day > 28
     or p_level is null or p_level not in ('beginner','intermediate','advanced')
     or p_answers is null or coalesce(array_ndims(p_answers),0) <> 1
     or cardinality(p_answers) <> 3
     or exists (select 1 from unnest(p_answers) as answer(value) where answer.value < 0 or answer.value > 2) then
    raise exception 'Invalid quiz submission';
  end if;

  v_key := case (p_theme_day::text || ':' || p_level)
    when '2:beginner' then array[2,0,0]
    when '2:intermediate' then array[2,0,1]
    when '2:advanced' then array[2,1,2]
    when '3:beginner' then array[0,0,0]
    when '3:intermediate' then array[2,2,0]
    when '3:advanced' then array[2,2,1]
    when '4:beginner' then array[2,0,1]
    when '4:intermediate' then array[2,1,1]
    when '4:advanced' then array[2,1,0]
    when '5:beginner' then array[1,1,0]
    when '5:intermediate' then array[1,0,1]
    when '5:advanced' then array[2,1,0]
    when '6:beginner' then array[2,2,1]
    when '6:intermediate' then array[0,2,2]
    when '6:advanced' then array[0,1,2]
    when '7:beginner' then array[2,1,2]
    when '7:intermediate' then array[2,1,0]
    when '7:advanced' then array[2,2,2]
    when '8:beginner' then array[1,1,0]
    when '8:intermediate' then array[0,2,1]
    when '8:advanced' then array[2,1,1]
    when '9:beginner' then array[0,0,2]
    when '9:intermediate' then array[0,2,1]
    when '9:advanced' then array[2,2,0]
    when '10:beginner' then array[2,1,1]
    when '10:intermediate' then array[1,3,2]
    when '10:advanced' then array[0,0,2]
    when '11:beginner' then array[2,0,2]
    when '11:intermediate' then array[1,0,1]
    when '11:advanced' then array[1,1,0]
    when '12:beginner' then array[2,2,0]
    when '12:intermediate' then array[1,2,2]
    when '12:advanced' then array[1,0,0]
    when '13:beginner' then array[0,0,2]
    when '13:intermediate' then array[0,0,1]
    when '13:advanced' then array[0,0,0]
    when '14:beginner' then array[0,0,0]
    when '14:intermediate' then array[2,1,1]
    when '14:advanced' then array[2,0,0]
    when '15:beginner' then array[2,0,1]
    when '15:intermediate' then array[2,0,0]
    when '15:advanced' then array[0,1,1]
    when '16:beginner' then array[0,2,1]
    when '16:intermediate' then array[2,0,0]
    when '16:advanced' then array[1,0,1]
    when '17:beginner' then array[2,1,0]
    when '17:intermediate' then array[0,0,0]
    when '17:advanced' then array[1,0,0]
    when '18:beginner' then array[0,2,1]
    when '18:intermediate' then array[2,2,2]
    when '18:advanced' then array[2,0,0]
    when '19:beginner' then array[2,2,0]
    when '19:intermediate' then array[1,0,2]
    when '19:advanced' then array[2,1,1]
    when '20:beginner' then array[2,0,0]
    when '20:intermediate' then array[0,0,1]
    when '20:advanced' then array[2,2,0]
    when '21:beginner' then array[0,2,0]
    when '21:intermediate' then array[2,1,2]
    when '21:advanced' then array[0,1,0]
    when '22:beginner' then array[2,0,2]
    when '22:intermediate' then array[0,0,1]
    when '22:advanced' then array[1,2,0]
    when '23:beginner' then array[0,1,0]
    when '23:intermediate' then array[0,2,0]
    when '23:advanced' then array[0,0,1]
    when '24:beginner' then array[0,1,2]
    when '24:intermediate' then array[1,0,2]
    when '24:advanced' then array[2,1,0]
    when '25:beginner' then array[1,1,0]
    when '25:intermediate' then array[1,1,2]
    when '25:advanced' then array[2,1,1]
    when '26:beginner' then array[0,2,2]
    when '26:intermediate' then array[1,2,0]
    when '26:advanced' then array[0,1,2]
    when '27:beginner' then array[0,0,0]
    when '27:intermediate' then array[1,1,2]
    when '27:advanced' then array[0,0,0]
    when '28:beginner' then array[1,1,0]
    when '28:intermediate' then array[1,2,1]
    when '28:advanced' then array[1,2,0]
    else null
  end;
  if v_key is null then
    raise exception 'Quiz not found';
  end if;
  v_total := cardinality(v_key);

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

  for v_index in 1..v_total loop
    if p_answers[v_index] = v_key[v_index] then
      v_score := v_score + 1;
    end if;
  end loop;

  insert into public.jgt_activity_attempts (
    user_id, theme_day, activity_key, learning_level, answer,
    is_correct, score, feedback
  ) values (
    v_user_id, p_theme_day, 'theme-quiz', p_level,
    jsonb_build_object('selected', to_jsonb(p_answers)),
    v_score = v_total, (v_score::numeric / v_total) * 100,
    jsonb_build_object('correct_count', v_score, 'total', v_total)
  ) returning id into v_attempt_id;

  insert into public.jgt_learning_events (
    user_id, theme_day, event_type, event_data
  ) values (
    v_user_id, p_theme_day, 'quiz_submitted',
    jsonb_build_object('learning_level', p_level, 'score_percent', (v_score::numeric / v_total) * 100)
  );

  return jsonb_build_object(
    'attempt_id', v_attempt_id,
    'correct_count', v_score,
    'total', v_total,
    'score_percent', (v_score::numeric / v_total) * 100
  );
end;
$$;

revoke all on function public.jgt_submit_theme_quiz(integer, text, integer[]) from public, anon;
grant execute on function public.jgt_submit_theme_quiz(integer, text, integer[]) to authenticated;
