'use client';

import { useEffect, useMemo, useState } from 'react';
import type { LessonEditorial, LessonVocabulary } from '../../../data/lesson-content';

type Level = 'Beginner' | 'Intermediate' | 'Advanced';
type LevelDetails = Partial<LessonEditorial['levels']>;
type Props = {
  day: number;
  vocabulary: LessonVocabulary[];
  phrase: { japanese: string; romaji: string; meaning: string };
  levels: LevelDetails;
};
type Item = { id: string; prompt: string; answer: string; options: string[]; explanation: string; skill: string };

const levelKey: Record<Level, 'beginner' | 'intermediate' | 'advanced'> = {
  Beginner: 'beginner', Intermediate: 'intermediate', Advanced: 'advanced'
};

export default function LessonKnowledgeCheck({ day, vocabulary, phrase, levels }: Props) {
  const [level, setLevel] = useState<Level>('Beginner');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [restored, setRestored] = useState(false);
  const storageKey = `jgt-knowledge-check-${day}`;
  const levelDetails = levels[levelKey[level]];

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
    const unique = (values: string[]) => [...new Set(values.filter(Boolean))];
    const optionsFor = (answer: string, pool: string[]) =>
      unique([answer, ...pool.filter(value => value !== answer)]).slice(0, 4);
    const items: Item[] = [];
    const add = (item: Item) => items.push(item);
    const vocabPool = vocabulary.map(word => word.meaning);
    const detail = levels[levelKey[level]];

    if (level === 'Beginner') {
      vocabulary.slice(0, 3).forEach((word, index) => add({
        id: `beginner-word-${index}`,
        prompt: `What does 「${word.japanese}」 mean?`,
        answer: word.meaning,
        options: optionsFor(word.meaning, vocabPool),
        skill: 'Core vocabulary',
        explanation: `「${word.japanese}」is read ${word.kana} (${word.romaji}) and means “${word.meaning}”. Start by recognising the word and saying it clearly.`
      }));
      const reading = vocabulary[0];
      add({
        id: 'beginner-reading', prompt: `How do you read 「${reading.japanese}」?`,
        answer: reading.kana, options: optionsFor(reading.kana, vocabulary.map(word => word.kana)),
        skill: 'Kana recognition',
        explanation: `The reading is ${reading.kana} (${reading.romaji}). Read the Japanese first, then check the kana.`
      });
      add({
        id: 'beginner-phrase', prompt: 'What does today’s useful expression mean?',
        answer: phrase.meaning,
        options: optionsFor(phrase.meaning, ['Where is the nearest station?', 'How much does this cost?', 'Could you say that again?']),
        skill: 'Essential expression',
        explanation: `「${phrase.japanese}」(${phrase.romaji}) means “${phrase.meaning}”. Learn it as one complete, useful expression.`
      });
    } else if (level === 'Intermediate') {
      vocabulary.slice(0, 2).forEach((word, index) => add({
        id: `intermediate-word-${index}`,
        prompt: `Choose the most accurate meaning of 「${word.japanese}」(${word.kana}).`,
        answer: word.meaning, options: optionsFor(word.meaning, vocabPool),
        skill: 'Vocabulary in context',
        explanation: `「${word.japanese}」means “${word.meaning}”. Connect the written form, reading and meaning before using it in a sentence.`
      }));
      add({
        id: 'intermediate-phrase', prompt: 'Which interpretation best matches the complete expression?',
        answer: phrase.meaning,
        options: optionsFor(phrase.meaning, ['Where is the nearest station?', 'How much does this cost?', 'Could you say that again?']),
        skill: 'Communicative meaning',
        explanation: `「${phrase.japanese}」means “${phrase.meaning}”. At this level, focus on the intention of the whole expression.`
      });
      if (detail) {
        add({
          id: 'intermediate-grammar', prompt: 'Which language pattern is the lesson asking you to practise?',
          answer: detail.grammar,
          options: optionsFor(detail.grammar, Object.values(levels).map(item => item?.grammar ?? '')),
          skill: 'Grammar selection',
          explanation: `The Intermediate grammar target is: ${detail.grammar}. Try adapting it to a second example of your own.`
        });
        add({
          id: 'intermediate-task', prompt: 'Which task best develops this lesson’s Intermediate skill?',
          answer: detail.practice,
          options: optionsFor(detail.practice, Object.values(levels).map(item => item?.practice ?? '')),
          skill: 'Applied communication',
          explanation: detail.practice
        });
      }
    } else {
      const word = vocabulary[0];
      add({
        id: 'advanced-vocabulary', prompt: `Which meaning accurately identifies 「${word.japanese}」 in this theme?`,
        answer: word.meaning, options: optionsFor(word.meaning, vocabPool),
        skill: 'Precise interpretation',
        explanation: `「${word.japanese}」(${word.kana}, ${word.romaji}) means “${word.meaning}”. Advanced study asks you to use precise vocabulary in a wider explanation.`
      });
      add({
        id: 'advanced-phrase', prompt: 'Which interpretation preserves the expression’s communicative intent?',
        answer: phrase.meaning,
        options: optionsFor(phrase.meaning, ['Where is the nearest station?', 'How much does this cost?', 'Could you say that again?']),
        skill: 'Pragmatic meaning',
        explanation: `The expression 「${phrase.japanese}」means “${phrase.meaning}”. Consider who is speaking, to whom, and in what situation.`
      });
      if (detail) {
        add({
          id: 'advanced-focus', prompt: 'What is the central Advanced learning objective for this theme?',
          answer: detail.focus,
          options: optionsFor(detail.focus, Object.values(levels).map(item => item?.focus ?? '')),
          skill: 'Nuance and cultural interpretation',
          explanation: detail.focus
        });
        add({
          id: 'advanced-grammar', prompt: 'Which structure supports the Advanced language work?',
          answer: detail.grammar,
          options: optionsFor(detail.grammar, Object.values(levels).map(item => item?.grammar ?? '')),
          skill: 'Register and expression',
          explanation: `Study this structure in context: ${detail.grammar}`
        });
        add({
          id: 'advanced-task', prompt: 'Which challenge should you complete to demonstrate Advanced application?',
          answer: detail.practice,
          options: optionsFor(detail.practice, Object.values(levels).map(item => item?.practice ?? '')),
          skill: 'Extended communication',
          explanation: detail.practice
        });
      }
    }
    return items;
  }, [vocabulary, phrase, levels, level]);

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
      <p>Choose your level, answer from memory, then study the feedback. Each pathway tests a different learning objective drawn from this lesson’s editorial level plan.</p>
      <div className="tile" style={{ marginTop: 14 }}>
        <label htmlFor={`day-${day}-quiz-level`}><strong>Your assessment level</strong></label>
        <select id={`day-${day}-quiz-level`} value={level} disabled={submitted} onChange={event => { setLevel(event.target.value as Level); setAnswers({}); }}>
          <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
        </select>
        {levelDetails && <div className="notice" style={{ marginTop: 12 }}>
          <strong>{levelDetails.label} · {levelDetails.jlpt}</strong>
          <p>{levelDetails.focus}</p><p><strong>Grammar:</strong> {levelDetails.grammar}</p><p><strong>Apply it:</strong> {levelDetails.practice}</p>
        </div>}
      </div>
      {questions.map((question, index) => (
        <div className="tile" key={question.id} style={{ marginTop: 14 }}>
          <small>Question {index + 1} of {questions.length} · {question.skill}</small>
          <h3>{question.prompt}</h3>
          {question.options.map(option => {
            const correct = submitted && option === question.answer;
            const incorrect = submitted && answers[question.id] === option && option !== question.answer;
            return <label className="lesson-option" key={option} style={correct ? { borderColor: 'var(--jgt-accent, currentColor)' } : undefined}>
              <input type="radio" name={`day-${day}-check-${question.id}`} value={option} checked={answers[question.id] === option} disabled={submitted}
                onChange={() => setAnswers(current => ({ ...current, [question.id]: option }))} />
              {option}{correct ? ' ✓' : incorrect ? ' — Review this answer' : ''}
            </label>;
          })}
          {submitted && <div className="notice" style={{ marginTop: 10 }}>
            <strong>{answers[question.id] === question.answer ? 'Correct — well done.' : `Correct answer: ${question.answer}`}</strong>
            <p>{question.explanation}</p>
          </div>}
        </div>
      ))}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginTop: 16 }}>
        {!submitted ? <button className="button" onClick={submit} disabled={Object.keys(answers).length !== questions.length}>Check my answers</button> : <>
          <div className="tag">Score: {score} / {questions.length} · {percent}%</div>
          <button className="button light" onClick={reset}>Try again</button>
        </>}
      </div>
      <p className="member-message">Attempts on this device: {attempts} · Best score: {bestScore}% · Saved locally on this device, not yet synced to your JGT account.</p>
      <p className="member-message">This is a lesson knowledge check, not a JLPT score or a verified test of podcast comprehension. Transcript-based listening questions can be added when each episode script is ready.</p>
    </section>
  );
}
