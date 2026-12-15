'use server';

import { revalidatePath } from 'next/cache';
import { getJgtLearningAccess, type JGTLevel } from '../../lib/jgt/access';
import { getThemeLesson } from '../../data/interactive-lessons';

export async function gradeThemeQuizAttempt(input: { day: number; level: string; answers: number[] }) {
  if (!Number.isInteger(input.day) || input.day < 2 || input.day > 28) {
    return { ok: false as const, message: 'This lesson number is not valid.' };
  }
  if (!['beginner', 'intermediate', 'advanced'].includes(input.level)) {
    return { ok: false as const, message: 'Choose a valid learning level.' };
  }
  if (!Array.isArray(input.answers) || input.answers.some((answer) => !Number.isInteger(answer) || answer < 0 || answer > 5)) {
    return { ok: false as const, message: 'Your quiz answers were not valid. Please try again.' };
  }

  const access = await getJgtLearningAccess(input.level as JGTLevel);
  if (!access.user) return { ok: false as const, message: 'Please sign in to take this member quiz.' };
  if (!access.allowed) return { ok: false as const, message: 'This quiz requires an active membership for this learning level.' };

  const lesson = getThemeLesson(input.day);
  const questions = lesson?.questions[input.level as JGTLevel];
  if (!questions || input.answers.length !== questions.length) {
    return { ok: false as const, message: 'The quiz could not be checked. Please reload the lesson.' };
  }
  if (input.answers.some((answer, index) => answer >= questions[index].choices.length)) {
    return { ok: false as const, message: 'One or more selected answers are invalid.' };
  }

  const feedback = questions.map((question, index) => ({
    correct: input.answers[index] === question.answer,
    explanation: question.explanation,
  }));
  const score = feedback.filter((item) => item.correct).length;
  // The account-sync RPC is supplied by the additive migration. Until that
  // migration is applied to a safe database, grading still works server-side
  // and the client keeps a clearly labelled on-device practice record.
  const { data: savedAttempt, error: saveError } = await access.supabase.rpc('jgt_submit_theme_quiz', {
    p_theme_day: input.day,
    p_level: input.level,
    p_answers: input.answers,
  });
  const savedToAccount = !saveError && Boolean(savedAttempt);
  if (savedToAccount) {
    revalidatePath('/dashboard');
    revalidatePath('/learn');
  }

  return {
    ok: true as const,
    score,
    total: questions.length,
    feedback,
    savedToAccount,
    message: savedToAccount
      ? 'Your quiz result has been saved to your JGT account.'
      : 'Your answers were checked securely. This result is currently retained on this device; account syncing will activate after the JGT quiz database migration is applied.',
  };
}
