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


## Expanded lesson-quality standard

Each draft should be reviewed against the following before approval:

- **Three distinct pathways:** Beginner, Intermediate and Advanced must have different language demands, not merely repeated material with longer descriptions.
- **Can-do outcomes:** Each level should state what the learner can do after the lesson.
- **Japanese accuracy:** Check kanji, kana, readings, romaji consistency, particles, politeness, naturalness and English glosses.
- **Grammar instruction:** Explain form, meaning, context and at least one common learner error where useful.
- **Vocabulary in context:** Include readings and natural example sentences, not isolated translations only.
- **Practice:** Include guided production, a realistic role-play and a freer speaking or writing task.
- **Quiz feedback:** Explain why the correct answer is right and why plausible distractors are wrong. An answer key alone is not enough for final premium content.
- **Listening:** Identify the actual source and listening objective. Do not claim Yurino/native-speaker recordings exist until the audio files and permissions are supplied and checked.
- **Cultural accuracy:** Distinguish documented facts, regional variation, personal observation and interpretation. Date-check information that can change.
- **Media integrity:** Preserve owner-assigned video links and cross-links; verify video contents and rights before embedding or reproducing any media.
- **Source preservation:** Do not replace original Google Sites writing, images, stories or links with expanded draft text. Keep a clear distinction until source comparison is complete.
- **Accessibility and device use:** Check headings, link labels, captions/transcripts where available, readable tables and iPhone/iPad layouts.

## Work completed in the current editorial pass

- Owner-supplied media inventory checked across the 28 lesson files and supplementary index.
- Shared media cross-links corrected or expanded for Days 10, 15 and 23.
- Day 28 now has a Kōshien cultural/language spotlight and more explanatory quiz feedback.
- Day 25, Day 27 and Day 21 now have expanded quiz feedback.
- Original source comparison, remaining quiz-feedback improvements, native-speaker/Yurino audio, workbook production and final device testing remain open tasks.


## Editorial pass — 14 December 2026 (continued)

- Expanded quiz feedback so each option is explained, not just the answer letter, across Days 1 and 3–20, 22–24 and 26. Days 21, 25, 27 and 28 already received expanded explanations in the earlier pass. Day 2 now has option-by-option feedback at all three levels.
- Added advanced, natural Japanese expression extensions across the reviewed lessons, with register notes and English glosses. Examples are labelled as supplementary teaching material and do not replace Yurino's original wording.
- Strengthened Day 14's historical-method section: documented evidence, scholarly interpretation, and legend/later tradition are explicitly separated, with Japanese attribution phrases.
- Created `content/workbooks/jgt-28-day-workbook-draft.md`, a private workbook draft with a vocabulary-card template, spaced-retrieval schedule, daily theme prompts, cumulative checkpoints and owner/editorial release checks.
- Quiz and workbook material remains draft content. It still requires Japanese editorial proofing, comparison with original Google Sites material, and owner approval before any member-facing release.

### Remaining lesson-quality work

- Day 2 beginner feedback and its intermediate/advanced checks are present; confirm all three check blocks during final proofreading.
- Day 10–16 and 17–20/22–24/26 quiz feedback has been expanded from the existing question options. Add listening-based and open-response assessment only when the actual source audio/transcript and marking rubric are available.
- Review Days 21, 25, 27 and 28 again as part of the final consistency pass, even though their quiz feedback was improved earlier.
- No audio recording is implied by the workbook or these edits. Yurino/native-speaker audio must be supplied and permission-checked before inclusion.
