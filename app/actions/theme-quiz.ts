'use server';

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

  return {
    ok: true as const,
    score,
    total: questions.length,
    feedback,
    savedToAccount: false as const,
  };
}
