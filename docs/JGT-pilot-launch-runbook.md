# JGT Founding Students — Technical Launch Runbook

This runbook is for the authorised JGT operator. The pilot is not open until every gate below is complete.

## Current state
- The public information page and application UI are implemented on the isolated development branch.
- Applications remain closed unless JGT_PILOT_APPLICATIONS_OPEN is explicitly set to true.
- No database migration in this pilot branch has been applied to the connected Supabase project.
- No pilot entitlements have been granted and no payments are involved.
- The branch contains 28 interactive theme lessons: Day 1 is implemented separately, and Days 2–28 are in the interactive lesson catalogue. Content and media still require editorial review; CI audits structure, not pedagogical accuracy.
- A separate staging database is not currently available because the Supabase organisation has reached its two-project limit. A development branch quote is US$0.01344/hour; no branch has been created. Obtain explicit approval for this recurring cost before proceeding.

## Database rollout
Apply these migrations in order to a dedicated non-production Supabase project first:
1. 202612140001_jgt_learning_engine.sql
2. 202612140002_jgt_pilot_applications.sql
3. 202612140003_jgt_pilot_entitlements_feedback.sql
4. 202612140004_jgt_server_authoritative_quiz.sql
5. 202612140005_jgt_atomic_pilot_allocation.sql
6. 202612140006_close_public_application_intake.sql
7. 202612140007_tighten_feedback_and_completion.sql

Important migration behavior:
- Authenticated learners can read their own quiz attempts but cannot insert or edit scores directly. Day 1 grading runs in a restricted database function.
- Learners cannot write engagement-event rows or activity-completion rows directly.
- Pilot allocation is an admin-only database function that serializes wave-capacity checks and rejects duplicate active entitlements.
- Feedback insertion requires an active, unrevoked pilot entitlement and bounded text fields. The feedback stages are first impressions (Day 0), Day 7, Day 21, Day 30 and optional after-lesson notes.
- Anonymous and ordinary authenticated clients cannot insert pilot applications directly. If intake is later enabled, the server action requires the server-only SUPABASE_SERVICE_ROLE_KEY. Never expose this key through NEXT_PUBLIC variables or browser code.
- The public application switch remains off until legal, privacy, anti-abuse and end-to-end gates are complete.

Verify RLS and database functions by testing as:
- anonymous user: cannot read or directly insert an application; cannot read learner data;
- ordinary authenticated user: can read only their own entitlement, vocabulary, attempts, events and feedback; cannot write quiz scores/events or review applications;
- pilot learner: can submit feedback only while the entitlement is active, within its start/end window and not revoked;
- JGT admin: can review applications, allocate/revoke entitlements and review feedback through trusted admin access;
- paid learner: retains existing paid access rules.

Never test with real participant information in staging. Use synthetic accounts and delete them after tests.

## Administrator role
The private route is /pilot/admin. It checks the authenticated user's Supabase Auth app_metadata role equals jgt_admin. This claim must be assigned only by a trusted project owner using the Supabase Auth Admin API/dashboard. Do not place the role in user-editable user_metadata. Remove the role promptly when an administrator no longer needs access.

The admin page can allocate a 30-day entitlement only after the applicant has created and confirmed a JGT account and a matching profiles row exists. The database function enforces the per-wave limits of 20, 30 and 50 current entitlements atomically. Each entitlement grants all three learning levels for the pilot. Revocation is immediate.

## Application intake
The application page is intentionally guarded. Keep JGT_PILOT_APPLICATIONS_OPEN unset or false until:
- JGT's legal data controller name and a monitored privacy contact address are inserted into the privacy page;
- the privacy notice explains application data and pilot learning analytics, and the retention policy is reviewed for the jurisdictions being targeted;
- an administrator deletion/request process is in place;
- the migrations and RLS/function tests pass in a separate non-production project;
- robust rate limiting and bot protection are implemented and tested;
- the application flow, duplicate handling and server-only service-role configuration are tested;
- the email/contact process for selected applicants is ready.

Only then enable JGT_PILOT_APPLICATIONS_OPEN=true in the Preview environment first. Do not enable it in Production without separate approval. Do not set the service-role key in a NEXT_PUBLIC variable.

## Trial model
Pilot entitlement is stored separately from paid profiles and Stripe. It does not set membership_status to active, does not create a Stripe customer or subscription, and has a fixed end date. The access helper checks the server-side entitlement and expiry. No card details are collected and no automatic charge is made.

## Pilot wave operations
- Wave 1: up to 20.
- Pause and fix any blocking access, usability or lesson problems.
- Wave 2: up to 30.
- Pause and review again.
- Wave 3: up to 50.
The database function enforces each wave's current capacity. The operator should still review the cohort before opening the next wave.

## Important remaining safeguards
- Add robust rate limiting/bot protection at the edge before public intake.
- Complete account deletion and data export processes.
- Add an admin-only CSV/export and applicant deletion workflow.
- Test expiry/revocation across every protected lesson route and server action.
- Review the 28 interactive lesson set for Japanese accuracy, clarity, cultural nuance and media accuracy before inviting external testers.
- Add accessibility, mobile Safari/iPad, email deliverability and end-to-end tests.
- Review data retention, analytics consent and cross-border privacy obligations with an appropriate adviser.
- Review the Supabase Auth warning that leaked-password protection is disabled; enable it only after checking sign-in and reset flows.

## Release boundaries
Preview only. Do not merge the development branch, apply migrations to the existing production Supabase project, switch on public applications, invite the public, change membership prices, or enable payments without explicit approval.
