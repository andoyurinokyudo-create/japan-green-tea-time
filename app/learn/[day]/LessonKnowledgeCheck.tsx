'use client';

import { useMemo, useState } from 'react';
import type { LessonVocabulary } from '../../../data/lesson-content';

type Props = {
  day: number;
  vocabulary: LessonVocabulary[];
  phrase: { japanese: string; romaji: string; meaning: string };
};

type Item = { prompt: string; answer: string; options: string[]; explanation: string };

export default function LessonKnowledgeCheck({ day, vocabulary, phrase }: Props) {
  const questions = useMemo<Item[]>(() => {
    if (!vocabulary.length) return [];
    const first = vocabulary[0];
    const second = vocabulary[Math.min(1, vocabulary.length - 1)];
    const third = vocabulary[Math.min(2, vocabulary.length - 1)];
    const distractors = vocabulary.map(item => item.meaning).filter(value => value !== first.meaning);
    const meaningOptions = [first.meaning, ...distractors.slice(0, 3)];
    const phraseOptions = [
      phrase.meaning,
      'Where is the nearest station?',
      'How much does this cost?',
      'Could you say that again?'
    ];
    const japaneseOptions = [
      second.japanese,
      first.japanese,
      third.japanese,
      vocabulary[Math.min(3, vocabulary.length - 1)].japanese
    ];
    return [
      {
        prompt: `What does 「${first.japanese}」 mean?`,
        answer: first.meaning,
        options: meaningOptions,
        explanation: `「${first.japanese}」(${first.kana}, ${first.romaji}) means “${first.meaning}”. Try saying it aloud, then listen to the podcast again for the word in context.`
      },
      {
        prompt: `Which Japanese expression means “${phrase.meaning}”?`,
        answer: phrase.japanese,
        options: phraseOptions,
        explanation: `The expression is 「${phrase.japanese}」. Its reading is ${phrase.romaji}. Listen for the expression's key words and notice how the sentence is formed.`
      },
      {
        prompt: `Which word is 「${third.meaning}」?`,
        answer: third.japanese,
        options: japaneseOptions,
        explanation: `「${third.japanese}」(${third.kana}, ${third.romaji}) means “${third.meaning}”. Connect the written form, sound and meaning rather than memorising only the English translation.`
      }
    ].map(item => ({ ...item, options: [...new Set(item.options)] }));
  }, [vocabulary, phrase]);

  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = questions.reduce((sum, question, index) => sum + (answers[index] === question.answer ? 1 : 0), 0);

  function reset() {
    setAnswers({});
    setSubmitted(false);
  }

  if (!questions.length) return null;

  return (
    <section className="lesson-practice" aria-labelledby={`day-${day}-knowledge-check`}>
      <div className="eyebrow">Listen · notice · remember</div>
      <h2 id={`day-${day}-knowledge-check`}>Day {day} knowledge check</h2>
      <p>Try this after your first podcast listen. These questions check the lesson's published vocabulary and key expression; they are not a transcript-based test of the episode.</p>
      {questions.map((question, index) => (
        <div className="tile" key={index} style={{ marginTop: 14 }}>
          <small>Question {index + 1} of {questions.length}</small>
          <h3>{question.prompt}</h3>
          {question.options.map(option => {
            const correct = submitted && option === question.answer;
            const incorrect = submitted && answers[index] === option && option !== question.answer;
            return (
              <label className="lesson-option" key={option} style={correct ? { borderColor: 'var(--jgt-accent, currentColor)' } : undefined}>
                <input
                  type="radio"
                  name={`day-${day}-check-${index}`}
                  value={option}
                  checked={answers[index] === option}
                  disabled={submitted}
                  onChange={() => setAnswers(current => ({ ...current, [index]: option }))}
                />
                {option}
                {correct ? ' ✓' : incorrect ? ' — Try reviewing this one' : ''}
              </label>
            );
          })}
          {submitted && (
            <div className="notice" style={{ marginTop: 10 }}>
              <strong>{answers[index] === question.answer ? 'Correct — nice work.' : `Answer: ${question.answer}`}</strong>
              <p>{question.explanation}</p>
            </div>
          )}
        </div>
      ))}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
        {!submitted ? (
          <button className="button" onClick={() => setSubmitted(true)} disabled={Object.keys(answers).length !== questions.length}>Check my answers</button>
        ) : (
          <>
            <div className="tag">Your score: {score} / {questions.length}</div>
            <button className="button light" onClick={reset}>Try again</button>
          </>
        )}
      </div>
      <p className="member-message">This is a learning check, not a JLPT score or a measure of podcast comprehension. Episode-specific questions will be added when the episode script or transcript is available.</p>
    </section>
  );
}
