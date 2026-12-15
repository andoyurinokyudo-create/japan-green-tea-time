# Japan Green Tea Time — staging and release checklist

This document describes the safe next steps for the JGT learning-engine pilot. It is deliberately conservative: the development branch is not production, and the prepared database migrations must not be applied to the live Supabase project without a separate staging validation and explicit approval.

## Current implementation boundary

- Development branch: `jgt-learning-engine-pilot`
- Review pull request: [JGT 28 interactive lesson engine and Day 1 pilot](https://github.com/andoyurinokyudo-create/japan-green-tea-time/pull/3)
- Public sample preview route: `/sample/food` (no login; no member quiz)
- Member lessons: `/learn/1` and `/learn/[day]` (existing server-side entitlement checks remain in place)
- Creator Studio: `/creator-studio` (read-only; requires trusted `app_metadata.role = jgt_admin`)
- The approved V10 production site, membership prices, Stripe settings and live learner records are outside this branch's release boundary.

## Environment verification recorded 15 December 2026

- Connected JGT Supabase project: `ukcflsfmhipmdlkwvysh`, status `ACTIVE_HEALTHY`.
- The connected project currently reports three applied migrations. The eight learning-engine/pilot migrations in this branch are not applied.
- No Supabase development branches currently exist.
- A Supabase development branch quote was returned at **US$0.01344 per hour**. It has not been created; explicit cost approval is required before creation.
- Supabase security advisors currently report leaked-password protection disabled. This is a warning to review and enable in a controlled auth-security change; it has not been changed.
- GitHub Actions run #205 passed on PR head `c88809f609ba403120dcbe7e7ec5e018f581cfc7`: lesson audit, TypeScript validation and Next.js production build all succeeded. A later documentation-only checklist commit records that result; no application code changed in that follow-up.
- Vercel deployment listing and Preview creation were both rejected with HTTP 403 (not authorised). No new Preview was created and no Production deployment was attempted.
- The pull request description must be kept aligned with the actual latest commit and CI state.

## Required before enabling central progress sync or a full CMS

1. Provision a dedicated Supabase staging project or development branch. The current organisation has reached its two-project limit. A branch quote of US$0.01344/hour has been returned but no branch has been created. Obtain explicit cost approval before creating it; do not delete or pause another project or upgrade a plan.
2. Connect the staging project's URL and public anon/publishable key to the Vercel Preview environment only. Keep Production environment variables unchanged.
3. Apply the eight additive JGT migrations to staging in timestamp order, beginning with `202612140001_jgt_learning_engine.sql` and ending with `202612150001_jgt_theme_quiz_grading.sql`. Review each migration and its RLS policies before applying it.
4. Test with separate anonymous, ordinary learner, single-level member, Complete/Lifetime member, Founding Student and administrator accounts.
5. Verify that anonymous users can open only the public sample; member lessons and quizzes remain inaccessible without the correct entitlement; invalid or cross-level quiz submissions are rejected; answer keys never appear in client payloads; and direct client writes to protected tables are denied.
6. Verify server-side quiz grading, account persistence, progress updates, vocabulary saves, pilot feedback and expiry behaviour in staging.
7. Assign the administrator role only through a trusted server-side Supabase Admin API workflow. The app checks `app_metadata.role = jgt_admin`; never grant this through user-editable `user_metadata`.
8. Test the Creator Studio on iPad and desktop. It is currently a read-only audit; do not add content editing or publish actions until version history, draft review, rollback and per-field validation are implemented.

## Content and media QA

- Review every assigned YouTube, Google Sites and podcast link in its lesson context.
- Confirm that any repeated video is intentionally cross-referenced and correctly labelled.
- Check that original Google Sites pages remain accessible and that each link points to the intended theme.
- Add exact Instagram post/reel and episode-level Spreaker links only when those exact URLs are supplied or verified; do not infer them from channel/feed links.
- Separate studio recordings by Yurino and a native speaker are still outstanding. Current device text-to-speech is not a substitute for those recordings.
- Confirm content permissions and attribution for embedded third-party media before public launch.

## Release gate

- Latest GitHub Actions TypeScript validation and production build must pass on the exact PR head.
- A Vercel Preview must be built from that same commit and manually checked on iPad and desktop. Current Vercel API access returned HTTP 403, so deployment access must be restored before this gate can pass.
- Supabase staging migration, RLS and role tests must pass. Review the current leaked-password-protection warning and enable protection after confirming the user-facing auth impact.
- The user must review and approve the preview.
- Only then should the PR be considered for merge. Do not merge, publish Production, change payment settings or modify membership pricing without explicit approval.

## Personal vocabulary workbook QA

The protected `/learn/workbook` route stores a learner's vocabulary notebook locally on the current device. Before release, verify:

- Anonymous users are redirected to sign-in; signed-in users without active membership or a current Founding Student entitlement are redirected to membership.
- The workbook key is scoped to the signed-in account so two accounts sharing a device do not see each other's notebook.
- New vocabulary items accept Japanese, meaning, optional kana reading, romaji and example sentences.
- Items appear in the correct theme filter and due-review list.
- “I remembered it” advances the 1 / 3 / 7 / 14 / 28-day review schedule; “Practise again tomorrow” resets the interval.
- Export produces a readable UTF-8 text backup with all saved items.
- Test local storage unavailable, malformed stored data and account switching. The page must explain that records are device-local and not account-synced.
