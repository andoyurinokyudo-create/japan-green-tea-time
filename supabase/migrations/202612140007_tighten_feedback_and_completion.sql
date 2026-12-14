-- Tighten learner feedback and activity-completion permissions.
-- Feedback submissions must come from an active pilot learner and meet the same
-- minimum content rules enforced by the server action.
drop policy if exists "Learners submit own pilot feedback" on public.jgt_pilot_feedback;
create policy "Active pilot learners submit own feedback"
  on public.jgt_pilot_feedback for insert to authenticated
  with check (
    auth.uid() = user_id
    and exists (
      select 1
      from public.jgt_pilot_entitlements e
      where e.user_id = auth.uid()
        and e.revoked_at is null
        and e.starts_at <= now()
        and e.ends_at > now()
    )
  );

alter table public.jgt_pilot_feedback
  add constraint jgt_pilot_feedback_rating_required
    check (rating is not null),
  add constraint jgt_pilot_feedback_most_valuable_length
    check (most_valuable is not null and char_length(btrim(most_valuable)) between 1 and 1200),
  add constraint jgt_pilot_feedback_optional_text_lengths
    check (
      (difficult is null or char_length(difficult) <= 1200)
      and (improvement is null or char_length(improvement) <= 1200)
    );

-- Completion rows are not yet written by a trusted server action. Keep them
-- read-only until an authoritative completion RPC is introduced.
revoke insert, update, delete on public.jgt_activity_completion from authenticated;
grant select on public.jgt_activity_completion to authenticated;
