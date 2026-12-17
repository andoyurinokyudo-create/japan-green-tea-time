'use client';

import { useEffect, useMemo, useState } from 'react';
import type { LessonVocabulary } from '../../../data/lesson-content';

type ReviewState = { interval: number; dueAt: number; repetitions: number };
type Props = { day: number; vocabulary: LessonVocabulary[] };
const DAY = 24 * 60 * 60 * 1000;

export default function SpacedRevision({ day, vocabulary }: Props) {
  const key = `jgt-spaced-review-${day}`;
  const [records, setRecords] = useState<Record<string, ReviewState>>({});
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [restored, setRestored] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) setRecords(JSON.parse(saved));
    } catch {}
    setRestored(true);
  }, [key]);

  useEffect(() => {
    if (!restored) return;
    try { localStorage.setItem(key, JSON.stringify(records)); } catch {}
  }, [key, records, restored]);

  const dueCards = useMemo(() => {
    const now = Date.now();
    return vocabulary.filter(card => !records[card.japanese] || records[card.japanese].dueAt <= now);
  }, [vocabulary, records]);
  const card = dueCards[index % Math.max(dueCards.length, 1)];
  const totalReviewed = Object.values(records).reduce((sum, item) => sum + item.repetitions, 0);

  function rate(rating: 'again' | 'hard' | 'good' | 'easy') {
    if (!card) return;
    const previous = records[card.japanese] ?? { interval: 0, dueAt: 0, repetitions: 0 };
    const interval = rating === 'again' ? 0
      : rating === 'hard' ? Math.max(1, Math.round((previous.interval || 1) * 1.2))
      : rating === 'good' ? Math.max(1, Math.round((previous.interval || 1) * 2))
      : Math.max(2, Math.round((previous.interval || 1) * 3));
    const next: ReviewState = {
      interval,
      dueAt: Date.now() + (rating === 'again' ? 10 * 60 * 1000 : interval * DAY),
      repetitions: previous.repetitions + 1,
    };
    setRecords(current => ({ ...current, [card.japanese]: next }));
    setRevealed(false);
    setIndex(0);
  }

  return (
    <section className="lesson-practice" aria-labelledby="spaced-revision-title">
      <div className="eyebrow">Make it stick · 復習</div>
      <h2 id="spaced-revision-title">Your spaced-revision deck</h2>
      <p>Return to these words over time. Rate how well you remembered each one and the deck will schedule your next review.</p>
      <div className="tile">
        <div className="tag">Day {day} vocabulary · {dueCards.length} due now</div>
        {card ? <>
          <h3 style={{fontSize:'2rem', marginTop:16}}>{card.japanese}</h3>
          <p>{card.kana} · {card.romaji}</p>
          {revealed ? <div className="notice"><strong>{card.meaning}</strong></div> : <p>Try to recall the meaning before revealing it.</p>}
          <button className="button light" onClick={() => setRevealed(value => !value)}>{revealed ? 'Hide meaning' : 'Reveal meaning'}</button>
          {revealed && <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:14}}>
            <button className="button light" onClick={() => rate('again')}>Again · 10 min</button>
            <button className="button light" onClick={() => rate('hard')}>Hard · 1+ days</button>
            <button className="button" onClick={() => rate('good')}>Good · longer</button>
            <button className="button" onClick={() => rate('easy')}>Easy · longest</button>
          </div>}
        </> : <div className="notice"><strong>All caught up for now.</strong><p>Your next review is scheduled. Come back later to keep the words fresh.</p></div>}
        <p className="member-message">Words reviewed: {totalReviewed} · Saved on this browser and device only; not yet synced to your JGT account.</p>
      </div>
    </section>
  );
}
