-- Make lesson completion idempotent across simultaneous devices and sessions.
-- Additive only. A duplicate preflight is required before applying to any populated database.
-- Production currently has no lesson_progress rows; this migration remains unapplied.

create unique index if not exists lesson_progress_user_day_level_unique_idx
  on public.lesson_progress(user_id, theme_day, learning_level);
