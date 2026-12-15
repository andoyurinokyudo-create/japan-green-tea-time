# JGT Founding Students Pilot — Operating Plan

Status: private implementation draft. Applications remain closed until the privacy, database, access, and account-deletion checks are completed.

## Offer
- Up to 100 Founding Students.
- 30 days of complimentary access.
- No card or payment details collected.
- No automatic charge or renewal at the end.
- No permanent discount or lifetime membership.
- Participants are invited in three waves: 20, 30, and 50.
- The invitation must list the exact lessons/features available to that cohort; do not imply all 28 interactive lessons are complete.

## Cohort sequence
1. Wave 1 (20): verify account creation, lesson access, mobile/tablet usability, progress persistence, and feedback flow.
2. Pause and fix blocking issues. Re-test with internal accounts.
3. Wave 2 (30): validate fixes, weekly return behaviour, and lesson completion.
4. Pause and refine.
5. Wave 3 (50): measure broader activation, repeat use, and paid intent.

Do not release the next wave automatically. An authorised JGT operator reviews the previous cohort's blocking issues first.

## Metrics
Track application submitted / invited / accepted; account confirmed and first sign-in; first lesson opened and completed; weekly active days and return rate; activity completion and objective quiz performance; feedback submitted; end-of-pilot intent to continue; and actual paid conversion only after a separate voluntary checkout.

Do not use registrations alone as a success measure. Define cohort denominators and time windows consistently.

## Participant feedback
Ask what brought the participant to JGT; which lesson or cultural feature was most useful and why; what was confusing; what they would improve; whether they would consider £20/month for one level; whether they would consider £50/month for all three levels; and what would need to be true for them to pay.

Distinguish stated willingness to pay from actual purchase behaviour. Do not treat a positive survey answer as a sale.

## Trial access model — required before invitations
The current membership gate recognises active paid profiles and a paid membership plan. Do not grant trial users paid status or rely on a client-side flag. Add a separately modelled, server-verified pilot entitlement with pilot start/end timestamps, cohort/wave, and revocation status. Every protected lesson/action must check that entitlement and the current time server-side. The trial must expire automatically without payment details or a subscription. Keep pilot access separate from Stripe and the existing paid membership plan.

## Privacy and safety launch gates
Before enabling the application form:
- confirm the legal data controller name and contact email;
- finalise the privacy notice and applicable international privacy disclosures;
- verify anonymous insert-only RLS and ensure applicants cannot read other applications;
- establish a trusted administrator process to review, export, update, and delete applications;
- test duplicate handling, abuse/rate limiting, and email delivery;
- publish a contact route for access/deletion requests;
- define retention and deletion for rejected applications and pilot accounts;
- provide separate optional marketing consent, unchecked by default;
- ensure selected participants receive the account/learning-data notice before account creation.

The privacy page is a draft and contains details that must be completed. The application form is guarded by JGT_PILOT_APPLICATIONS_OPEN=true; leave this unset until the launch gates pass.

## Existing commercial prices to test (not change)
- Beginner: £20/month
- Intermediate: £20/month
- Advanced: £20/month
- Complete: £50/month

Do not create discounts, lifetime offers, automatic renewals, or payment collection as part of the free pilot.

## Release boundaries
- Preview only during development.
- Do not apply the migration to production, merge the PR, alter live membership records, configure payment, or publish invitations without explicit approval.
- Keep the approved V10 visual system intact.
