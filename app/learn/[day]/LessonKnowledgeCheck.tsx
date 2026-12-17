'use client';

import { useEffect, useMemo, useState } from 'react';
import type { LessonVocabulary } from '../../../data/lesson-content';

type Props = {
  day: number;
  vocabulary: LessonVocabulary[];
  phrase: { japanese: string; romaji: string; meaning: string };
};
type Level = 'Beginner' | 'Intermediate' | 'Advanced';
type Item = { id: string; prompt: string; answer: string; options: string[]; explanation: string; skill: string };

export default function LessonKnowledgeCheck({ day, vocabulary, phrase }: Props) {
  const [level, setLevel] = useState<Level>('Beginner');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [restored, setRestored] = useState(false);
  const storageKey = `jgt-knowledge-check-${day}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const data = JSON.parse(saved);
        if (['Beginner', 'Intermediate', 'Advanced'].includes(data.level)) setLevel(data.level);
        if (typeof data.attempts === 'number') setAttempts(data.attempts);
        if (typeof data.bestScore === 'number') setBestScore(data.bestScore);
      }
    } catch {}
    setRestored(true);
  }, [storageKey]);

  useEffect(() => {
    if (!restored) return;
    try { localStorage.setItem(storageKey, JSON.stringify({ level, attempts, bestScore })); } catch {}
  }, [storageKey, level, attempts, bestScore, restored]);

  const questions = useMemo<Item[]>(() => {
    if (!vocabulary.length) return [];
    const unique = (values: string[]) => [...new Set(values)];
    const buildOptions = (correct: string, pool: string[]) => {
      const choices = unique([correct, ...pool.filter(value => value !== correct)]).slice(0, 4);
      return choices;
    };
    const items: Item[] = [];
    const vocab = vocabulary.slice(0, 4);
    vocab.forEach((word, index) => {
      const pool = vocabulary.map(item => item.meaning);
      const prompt = level === 'Beginner'
        ? `What does 「${word.japanese}」 mean?`
        : level === 'Intermediate'
          ? `Choose the most accurate meaning of 「${word.japanese}」 (${word.kana}).`
          : `A learner encounters 「${word.japanese}」 in this theme. Which interpretation is accurate?`;
      items.push({
        id: `meaning-${index}`,
        prompt,
        answer: word.meaning,
        options: buildOptions(word.meaning, pool),
        skill: 'Vocabulary · meaning',
        explanation: `「${word.japanese}」is read ${word.kana} (${word.romaji}) and means “${word.meaning}”. Link the kanji/kana, pronunciation and meaning together. On your next podcast listen, see whether you can recognise this idea in context.`
      });
    });
    const phrasePrompt = level === 'Beginner'
      ? 'What does today’s key Japanese expression mean?'
      : level === 'Intermediate'
        ? 'Select the correct interpretation of the complete expression.'
        : 'Which interpretation best preserves the communicative intent of the expression?';
    items.push({
      id: 'key-phrase',
      prompt: phrasePrompt,
      answer: phrase.meaning,
      options: buildOptions(phrase.meaning, [
        'Where is the nearest station?',
        'How much does this cost?',
        'Could you say that again?',
        'I do not understand the question.'
      ]),
      skill: 'Useful expression · meaning',
      explanation: `The expression is 「${phrase.japanese}」 (${phrase.romaji}). It means “${phrase.meaning}”. Learn it as a complete expression first, then notice how its parts work together.`
    });
    const reading = vocabulary[0];
    items.push({
      id: 'reading',
      prompt: level === 'Advanced'
        ? `Which kana reading corresponds to the written word 「${reading.japanese}」?`
        : `How do you read 「${reading.japanese}」?`,
      answer: reading.kana,
      options: buildOptions(reading.kana, vocabulary.map(item => item.kana)),
      skill: 'Reading · kana',
      explanation: `The reading shown in this lesson is ${reading.kana} (${reading.romaji}). Read the Japanese form first, then use kana and romaji to check your pronunciation.`
    });
    return items;
  }, [vocabulary, phrase, level]);

  const score = questions.reduce((sum, question) => sum + (answers[question.id] === question.answer ? 1 : 0), 0);
  const percent = questions.length ? Math.round(score / questions.length * 100) : 0;

  function submit() {
    setSubmitted(true);
    setAttempts(value => value + 1);
    setBestScore(value => Math.max(value, percent));
  }
  function reset() {
    setAnswers({});
    setSubmitted(false);
  }

  if (!questions.length) return null;

  return (
    <section className="lesson-practice" aria-labelledby={`day-${day}-knowledge-check`}>
      <div className="eyebrow">Listen · notice · remember</div>
      <h2 id={`day-${day}-knowledge-check`}>Day {day} knowledge check</h2>
      <p>Choose your level, answer from memory, then read the feedback. These questions check the lesson vocabulary and key expression—not an unverified transcript of the podcast.</p>
      <div className="tile" style={{ marginTop: 14 }}>
        <label htmlFor={`day-${day}-quiz-level`}><strong>Your assessment level</strong></label>
        <select id={`day-${day}-quiz-level`} value={level} disabled={submitted} onChange={event => { setLevel(event.target.value as Level); setAnswers({}); }}>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
        <p className="member-message">{level === 'Beginner' ? 'Focus: recognise core words and their meanings.' : level === 'Intermediate' ? 'Focus: connect written forms, readings and accurate meanings.' : 'Focus: interpret vocabulary and expressions precisely in context.'}</p>
      </div>
      {questions.map((question, index) => (
        <div className="tile" key={question.id} style={{ marginTop: 14 }}>
          <small>Question {index + 1} of {questions.length} · {question.skill}</small>
          <h3>{question.prompt}</h3>
          {question.options.map(option => {
            const correct = submitted && option === question.answer;
            const incorrect = submitted && answers[question.id] === option && option !== question.answer;
            return (
              <label className="lesson-option" key={option} style={correct ? { borderColor: 'var(--jgt-accent, currentColor)' } : undefined}>
                <input type="radio" name={`day-${day}-check-${question.id}`} value={option}
                  checked={answers[question.id] === option} disabled={submitted}
                  onChange={() => setAnswers(current => ({ ...current, [question.id]: option }))} />
                {option}{correct ? ' ✓' : incorrect ? ' — Review this answer' : ''}
              </label>
            );
          })}
          {submitted && <div className="notice" style={{ marginTop: 10 }}>
            <strong>{answers[question.id] === question.answer ? 'Correct — well done.' : `Correct answer: ${question.answer}`}</strong>
            <p>{question.explanation}</p>
          </div>}
        </div>
      ))}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginTop: 16 }}>
        {!submitted
          ? <button className="button" onClick={submit} disabled={Object.keys(answers).length !== questions.length}>Check my answers</button>
          : <>
              <div className="tag">Score: {score} / {questions.length} · {percent}%</div>
              <button className="button light" onClick={reset}>Try again</button>
            </>}
      </div>
      <p className="member-message">Attempts on this device: {attempts} · Best score: {bestScore}% · Saved locally on this device, not yet synced to your JGT account.</p>
      <p className="member-message">This is a lesson knowledge check, not a JLPT score or a verified test of podcast comprehension. Transcript-based listening questions can be added when each episode script is ready.</p>
    </section>
  );
}
