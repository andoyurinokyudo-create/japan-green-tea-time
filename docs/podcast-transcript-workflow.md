# JGT podcast transcript and question workflow

## Principle

The podcast is the primary listening source. Do not write episode-comprehension questions from the episode title, lesson vocabulary, a general topic summary, or memory. Questions must be checked against the actual episode transcript and, where meaning or tone matters, the audio.

## Episode transcript discovery

The learner page checks the public Spreaker RSS feed for a `podcast:transcript` link on the editorially matched episode. This is discovery only: a published transcript link is not automatically considered accurate or approved.

If no transcript link is present, request an episode transcript from the show owner or export one from the creator's own transcription workflow. Do not silently substitute a transcript from another episode.

## Editorial review checklist

1. Confirm the episode title, episode URL and JGT day mapping.
2. Read the full transcript while listening to the corresponding audio.
3. Correct speaker names, Japanese transcription, punctuation and obvious speech-recognition errors.
4. Mark useful time ranges or transcript passages for each proposed question.
5. Check that every answer is directly supported by the episode.
6. Ensure distractors are plausible but not also correct.
7. Write an explanation that tells the learner why the answer is supported.
8. Create separate Beginner, Intermediate and Advanced listening tasks where the transcript supports them.
9. Mark the assessment ready only after a human editorial review.

## Question data format

Add approved questions to `data/podcast-assessments.ts` under the correct day:

```ts
{
  prompt: 'What does the speaker explain about ...?',
  options: ['Option A', 'Option B', 'Option C', 'Option D'],
  answer: 'Option B',
  explanation: 'The speaker explains ... This is why option B is supported.',
  evidence: 'Transcript 02:14–02:38',
  level: 'Intermediate'
}
```

Use short evidence labels such as timestamps or transcript section names. Avoid copying long passages from the recording into the question bank. Questions should test listening comprehension, not reward guessing from the lesson's vocabulary list.

## Current matching status

Confirmed public catalogue matches currently exist for Days 1–7, 9, 10 and 12. Days 8 and 11 are not assigned because the public listing includes a combined “Owarai / Kansai” title that needs owner confirmation. Days 13–28 have no confirmed episode mapping in the catalogue currently recorded by JGT.

The application will show transcript discovery status and will not show an episode-specific quiz until approved questions exist.
