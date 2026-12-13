# Private JGT lesson draft review

The lesson draft review routes are deliberately separate from the paid member learning area.

## Access control

Set `JGT_CONTENT_REVIEW_EMAIL` in the Vercel **Preview** environment to the exact email address used by the content reviewer to sign in to JGT. The route checks the authenticated Supabase user email against this value and returns a 404 if the variable is missing or does not match.

Do not set this variable in Production until the review process and release decision have been completed. Do not add the reviewer email to source control.

## Routes

- `/preview/lesson-drafts` — private index of all 28 lesson drafts.
- `/preview/lesson-drafts/1` through `/preview/lesson-drafts/28` — individual draft review pages.

The pages include no-index metadata and a visible draft warning. They are not linked from the member lesson dashboard.

## Release checklist

Before moving any draft into member-facing lessons:

1. Compare it against the corresponding original Google Sites material.
2. Preserve the user's wording, examples, photos, and original links where appropriate.
3. Verify the exact podcast episode and any video/audio links.
4. Check Japanese accuracy, level progression, quiz answers, and cultural context.
5. Obtain the user's explicit approval for the lesson.
6. Only then connect the approved lesson to its member route and test access for each membership plan.

No payment, production deployment, or database schema change is part of this review workflow.
