# JGT Founding Students — Technical Launch Runbook

This runbook is for the authorised JGT operator. The pilot is not open until every gate below is complete.

## Current state
- The public information page and application UI are implemented on the isolated development branch.
- Applications remain closed unless JGT_PILOT_APPLICATIONS_OPEN is explicitly set to true.
- No database migration in this pilot branch has been applied to the connected Supabase project.
- No pilot entitlements have been granted and no payments are involved.
- The learning pilot currently has one interactive lesson (Day 1), not 28 completed interactive lessons.

## Database rollout
Apply these migrations in order to a dedicated non-production Supabase project first:
1. 202612140001_jgt_learning_engine.sql
2. 202612140002_jgt_pilot_applications.sql
3. 202612140003_jgt_pilot_entitlements_feedback.sql

Verify RLS by testing as:
- anonymous user: can submit an application only; cannot read or update any application;
- ordinary authenticated user: can read only their own entitlement, learning events, and feedback; cannot review applications or allocate entitlements;
- pilot learner: can access only while the entitlement is within its start/end window and not revoked;
- JGT admin: can review applications and allocate/revoke entitlements;
- paid learner: retains existing paid access rules.

Never test with real participant information in staging. Use synthetic accounts and delete them after tests.

## Administrator role
The private route is /pilot/admin. It checks the authenticated user's Supabase Auth app_metadata role equals jgt_admin. This claim must be assigned only by a trusted project owner using the Supabase Auth Admin API/dashboard. Do not place the role in user-editable user_metadata. Remove the role promptly when an administrator no longer needs access.

The admin page can allocate a 30-day entitlement only after the applicant has created and confirmed a JGT account and a matching profiles row exists. It enforces the per-wave limits of 20, 30 and 50 current entitlements. Each entitlement grants all three learning levels for the pilot. Revocation is immediate.

## Application intake
The application page is intentionally guarded. Keep JGT_PILOT_APPLICATIONS_OPEN unset or false until:
- JGT's legal data controller name and a monitored privacy contact address are inserted into the privacy page;
- the privacy notice and retention policy are reviewed for the jurisdictions being targeted;
- an administrator deletion/request process is in place;
- the migrations and RLS tests pass;
- the application flow, duplicate handling and rate limiting are tested;
- the email/contact process for selected applicants is ready.

Only then enable JGT_PILOT_APPLICATIONS_OPEN=true in the Preview environment first. Do not enable it in Production without separate approval.

## Trial model
Pilot entitlement is stored separately from paid profiles and Stripe. It does not set membership_status to active, does not create a Stripe customer or subscription, and has a fixed end date. The access helper checks the server-side entitlement and expiry. No card details are collected and no automatic charge is made.

## Pilot wave operations
- Wave 1: up to 20.
- Pause and fix any blocking access, usability or lesson problems.
- Wave 2: up to 30.
- Pause and review again.
- Wave 3: up to 50.
The admin page enforces each wave's current capacity. The operator should still review the cohort before opening the next wave.

## Important remaining safeguards
- Add robust rate limiting/bot protection at the edge before public intake.
- Complete account deletion and data export processes.
- Add an admin-only CSV/export and applicant deletion workflow.
- Test expiry/revocation across every protected lesson route and server action.
- Build the remaining pilot lesson set before inviting students beyond the initial internal test.
- Add accessibility, mobile Safari/iPad, email deliverability and end-to-end tests.
- Review data retention, analytics consent and cross-border privacy obligations with an appropriate adviser.

## Release boundaries
Preview only. Do not merge the development branch, apply migrations to the existing production Supabase project, switch on public applications, invite the public, change membership prices, or enable payments without explicit approval.
