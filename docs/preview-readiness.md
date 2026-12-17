# JGT V10 member preview — readiness notes

This branch is a development preview based on the approved V10 design. It is not Production and must not be merged or published without Yurino's approval.

## Implemented in the preview branch

- Member account creation, sign-in, sign-out and password-reset flow, using Supabase SSR cookies so server routes can verify the session.
- Email callback with a safe internal redirect and a guard against duplicate PKCE code exchange.
- "Your JGT Space" dashboard with membership status, 28-theme progress and per-theme progress indicators.
- Lesson progress stored against the canonical `jgt_lesson_progress` table. Saving a lesson cannot reduce a previously saved completion percentage.
- Lesson workspace routes for all 28 days, with lesson editorial delivered by a server route that checks the signed-in member's active tier before returning the relevant level content. Day 1 is the free sample; other free visitors receive a limited preview. Fixed tiers receive only their own level; Complete/Lifetime receive all three.
- Original preview teaching drafts for all 28 themes: overview, cultural note, model phrase, vocabulary, three learning levels, indicative JLPT alignment and reflection.
- Romaji reading guidance and prepared scripts for Yurino and native-speaker recordings. Actual audio files have not yet been supplied.
- Starter quiz questions for every theme. Day 1 has nine questions; Days 2–28 have six each (two per level). Answer keys are stored in the private schema and grading is performed by the security-definer RPC.
- Separate Books & Novels culture feature, linked to Day 25 without changing the 28-day numbering.
- Verified original source links for Day 1 and Day 28, and the two known Day 6 Tohoku video links.
- Approved membership prices shown in the membership page. Checkout remains disabled.
- Generated Supabase TypeScript types and a GitHub Actions typecheck/build workflow.

## Test-backend safeguards

- Canonical JGT tables are used; no new generic duplicate tables were added.
- Client roles cannot insert or update membership rows.
- Client roles cannot insert or update quiz attempts or directly write quiz scores.
- Quiz answer keys are private and unavailable to client roles.
- RLS limits member profiles, memberships, progress and attempts to the signed-in user's own records, with quiz questions additionally restricted by active membership tier.
- All 28 lessons remain unpublished drafts.


## Content confidentiality limitation

The GitHub repository is currently public, and the original preview lesson draft file has already appeared in its public commit history. The website's server-side tier check limits what an ordinary browser session receives, but it cannot make that source confidential while the repository history remains public. Do not treat the full lesson editorial as protected premium intellectual property until the repository visibility/history issue is resolved with the owner's approval. Quiz answer keys are separately stored in Supabase's private schema and are not exposed in the public repository.

## Still required before a real pilot

1. Obtain a successful Vercel Preview deployment. Vercel currently reports the free daily deployment cap (100 deployments) and a 24-hour retry window.
2. Add the actual Preview callback URL to Supabase Auth's allowed redirect URLs, then test signup confirmation and password recovery end to end.
3. Test account creation, login, logout, reset, progress persistence across devices and membership expiry.
4. Expand the starter quizzes into full multi-question assessments with more varied question types and detailed level-specific feedback.
5. Restore and check the original Google Sites content and remaining episode-specific YouTube links. Do not invent missing source URLs.
6. Obtain Yurino and native-speaker audio recordings and attach the approved files.
7. Complete Japanese editorial review, accessibility and mobile usability checks.
8. Configure payment provider events in test mode and verify entitlement changes before any live checkout is enabled.
9. Obtain explicit editorial approval before publishing any lesson.

## Current editorial distinction

The new material in `data/lesson-content.ts` is original preview copy prepared for development. It is not represented as a verbatim transfer of the user's original Google Sites pages. The original material remains the source of truth and must be reconciled before publication.
