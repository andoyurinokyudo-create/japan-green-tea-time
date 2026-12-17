'use client';

import { useEffect, useMemo, useState } from 'react';
import { lessonEditorial } from '../../../data/lesson-content';

type Question = { id: string; day: number; kind: string; prompt: string; answer: string; options: string[]; explanation: string };

function buildQuestions(): Question[] {
  const allMeanings = Object.values(lessonEditorial).flatMap(lesson => lesson.vocabulary.map(word => word.meaning));
  const unique = [...new Set(allMeanings)];
  const questions: Question[] = [];
  Object.entries(lessonEditorial).sort(([a], [b]) => Number(a) - Number(b)).forEach(([dayText, lesson]) => {
    const day = Number(dayText);
    const word = lesson.vocabulary[0];
    if (word) {
      const distractors = unique.filter(value => value !== word.meaning);
      const offset = (day * 3) % Math.max(1, distractors.length);
      const choices = [word.meaning, ...Array.from({ length: 3 }, (_, index) => distractors[(offset + index) % distractors.length])];
      questions.push({
        id: `day-${day}-word`, day, kind: 'Vocabulary',
        prompt: `What does 「${word.japanese}」 mean?`,
        answer: word.meaning, options: choices,
        explanation: `「${word.japanese}」 is read ${word.kana} (${word.romaji}) and means “${word.meaning}”.`
      });
    }
    const phrase = lesson.phrase;
    const phraseDistractors = unique.filter(value => value !== phrase.meaning && !phrase.meaning.includes(value));
    const offset = (day * 5 + 7) % Math.max(1, phraseDistractors.length);
    const choices = [phrase.meaning, ...Array.from({ length: 3 }, (_, index) => phraseDistractors[(offset + index) % phraseDistractors.length])];
    questions.push({
      id: `day-${day}-phrase`, day, kind: 'Useful expression',
      prompt: `What is the meaning of 「${phrase.japanese}」?`,
      answer: phrase.meaning, options: choices,
      explanation: `「${phrase.japanese}」 (${phrase.romaji}) means “${phrase.meaning}”. Learn the expression as a complete phrase and consider when you would naturally use it.`
    });
  });
  return questions;
}

const questions = buildQuestions();

export default function FinalAssessment() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [restored, setRestored] = useState(false);
  const [showReview, setShowReview] = useState(true);
  const storageKey = 'jgt-28-day-final-assessment';

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const data = JSON.parse(saved);
        if (typeof data.attempts === 'number') setAttempts(data.attempts);
        if (typeof data.bestScore === 'number') setBestScore(data.bestScore);
      }
    } catch {}
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try { localStorage.setItem(storageKey, JSON.stringify({ attempts, bestScore })); } catch {}
  }, [attempts, bestScore, restored]);

  const score = useMemo(() => questions.reduce((total, question) => total + (answers[question.id] === question.answer ? 1 : 0), 0), [answers]);
  const percentage = Math.round(score / questions.length * 100);
  const complete = Object.keys(answers).length === questions.length;

  function submit() {
    if (!complete) return;
    setSubmitted(true);
    setAttempts(value => value + 1);
    setBestScore(value => Math.max(value, percentage));
  }
  function retry() {
    setAnswers({});
    setSubmitted(false);
    setShowReview(true);
  }

  return <section className="section final-assessment">
    <div className="eyebrow">The 28-day journey · 総合復習</div>
    <h2>Your JGT course checkpoint</h2>
    <p className="sectionintro">Bring the whole journey together. This 56-question review draws on the vocabulary and key expressions in all 28 JGT lesson drafts: two questions per theme.</p>
    <div className="notice">
      <strong>What this assessment measures</strong>
      <p>Vocabulary and expression recall from the current JGT lesson materials. It is not a JLPT exam, a certificate, or a test of podcast-audio comprehension. Podcast listening questions will be added when verified episode transcripts are available.</p>
    </div>
    {!submitted ? <>
      <div className="tile" style={{ marginTop: 16 }}>
        <div className="section-top"><strong>Course review</strong><span className="tag">{Object.keys(answers).length} / {questions.length} answered</span></div>
        <div className="guided-progress" aria-label={`${Object.keys(answers).length} of ${questions.length} questions answered`}>
          <div style={{ height: 8, width: `${Object.keys(answers).length / questions.length * 100}%`, background: 'var(--jgt-accent, currentColor)', borderRadius: 8 }} />
        </div>
        <p className="member-message">Answer every question, then check your result. You can change any answer before submitting.</p>
      </div>
      {questions.map((question, index) => <article className="tile" key={question.id} style={{ marginTop: 12 }}>
        <small>QUESTION {index + 1} / {questions.length} · DAY {question.day} · {question.kind.toUpperCase()}</small>
        <h3>{question.prompt}</h3>
        {question.options.map(option => <label className="lesson-option" key={option}>
          <input type="radio" name={question.id} value={option} checked={answers[question.id] === option} onChange={() => setAnswers(current => ({ ...current, [question.id]: option }))} />
          {option}
        </label>)}
      </article>)}
      <button className="button" style={{ marginTop: 18 }} disabled={!complete} onClick={submit}>Submit course checkpoint</button>
      {!complete && <p className="member-message">Please answer all {questions.length} questions before submitting.</p>}
    </> : <>
      <div className="tile" style={{ marginTop: 16 }}>
        <div className="eyebrow">Your result</div>
        <h2>{score} / {questions.length} · {percentage}%</h2>
        <p>{percentage >= 90 ? 'Excellent recall. Keep your knowledge fresh with spaced revision.' : percentage >= 70 ? 'A strong foundation. Review the explanations and revisit any themes that felt difficult.' : 'This is a useful map of what to revisit. Return to the relevant days, then try again.'}</p>
        <p className="member-message">Attempts on this device: {attempts} · Best score: {bestScore}%</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="button" onClick={retry}>Try the checkpoint again</button>
          <button className="button light" onClick={() => setShowReview(value => !value)}>{showReview ? 'Hide' : 'Show'} answer review</button>
        </div>
      </div>
      {showReview && questions.map((question, index) => {
        const correct = answers[question.id] === question.answer;
        return <article className="tile" key={question.id} style={{ marginTop: 12 }}>
          <small>DAY {question.day} · {question.kind.toUpperCase()}</small>
          <h3>{question.prompt}</h3>
          <p><strong>{correct ? 'Correct' : 'Review this one'} · Answer: {question.answer}</strong></p>
          <p>{question.explanation}</p>
        </article>;
      })}
    </>}
    <p className="member-message" style={{ marginTop: 18 }}>Your attempts and best score are stored in this browser on this device only. This checkpoint does not issue a formal JGT certificate or synchronise results to your member account.</p>
  </section>;
}
