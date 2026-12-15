# JGT Learning Engine — Day 1 Pilot

Status: implementation specification on the isolated `jgt-learning-engine-pilot` branch.
Design authority: approved V10 styling. No redesign, production deployment, pricing change, payment change, or merge is authorised by this work.

## Objective
Turn the existing Day 1 restaurant lesson into the reference implementation for one reusable learning engine used by all 28 episodes. Preserve original lesson content and supplied media links; mark new editorial material as supplementary until source-checked.

## Pilot student journey
1. Sign in using the existing Supabase authentication flow.
2. Resolve the member's plan and access on the server. Never trust a client-supplied plan.
3. Open Day 1 and select Beginner, Intermediate, or Advanced within the member's entitlement.
4. Complete a vocabulary/recognition task, a contextual choice task, a restaurant roleplay, a short writing task, and a reflection.
5. Receive answer-specific explanations, not only a correct/incorrect marker.
6. Save activity attempts and completion to Supabase.
7. Save vocabulary to a personal list and schedule a review.
8. Leave and return; restore progress from the authenticated account.

## Reusable activity contract
Each activity has a stable `activity_key`, `theme_day`, activity type, instruction, level-specific prompt, response format, expected answer or rubric, explanation, optional hint, and source/media references. Objective questions are automatically marked. Open writing and speaking use transparent rubrics and model responses; do not claim automated scoring is a perfect assessment of natural Japanese.

## Day 1 activity set
- `food-vocab-recognition`: identify restaurant vocabulary in Japanese.
- `food-polite-order`: choose an appropriate request and distinguish register.
- `food-order-roleplay`: ask for a recommendation, order a dish, and ask about ingredients.
- `food-short-writing`: write a short restaurant exchange; show a model and rubric.
- `food-reflection`: self-assess whether the learner can order without a model.

## Level design
- Beginner: guided vocabulary, sentence frames, kana/romaji support where appropriate, short dialogues.
- Intermediate: less-guided exchanges, reasons/preferences, natural register choices, connected writing.
- Advanced: nuance, politeness/register, implied meaning, flexible roleplay, longer explanation.
Advanced means greater independence and nuance, not simply more words.

## Persistence model
The additive migration `supabase/migrations/202612140001_jgt_learning_engine.sql` introduces:
- `jgt_activity_attempts`
- `jgt_vocabulary_items`
- `jgt_vocabulary_reviews`
- `jgt_activity_completion`

Each table is user-owned and has RLS enabled. Existing `profiles` and `lesson_progress` are retained. Apply the migration to a disposable/staging project first, test authenticated CRUD and cross-user denial, then review before any production application.

## Dashboard requirements
- Continue learning (last incomplete activity)
- 28-episode overview with per-episode status
- Detailed activity completion
- Quiz history and explanations
- Saved vocabulary and due reviews
- Learning-level and membership status
- Clear empty states for new learners

## Acceptance tests
- Anonymous user cannot read or write member learning records.
- Member A cannot read or modify Member B's attempts, vocabulary, reviews, or completions.
- A completed activity remains completed after sign-out/sign-in.
- A repeated attempt creates history without overwriting prior attempts.
- Vocabulary can be added, reviewed, and removed by its owner only.
- Lesson access is denied server-side when the plan does not include that level.
- Existing V10 visual styling and existing page structure remain unchanged.
- No real payment or production deployment is part of this pilot.

## Release gates
Do not merge or deploy until: migration is tested in staging; auth and RLS checks pass; Day 1 end-to-end tests pass; existing build errors are resolved; all changed routes are checked at tablet/mobile widths; Yurino approves the preview.
