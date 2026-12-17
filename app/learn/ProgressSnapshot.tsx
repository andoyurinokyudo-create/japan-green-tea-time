'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';

type DayProgress = {
  day: number;
  guidedSteps: number;
  podcastComplete: boolean;
  quizAttempts: number;
  bestScore: number;
  wordsReviewed: number;
  fieldworkSaved: boolean;
  started: boolean;
};

function readDay(day: number): DayProgress {
  const read = (key: string): any => {
    try { const raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) : null; }
    catch { return null; }
  };
  const guided = read(`jgt-guided-lesson-${day}`);
  const podcast = read(`jgt-podcast-first-${day}`);
  const quiz = read(`jgt-knowledge-check-${day}`);
  const spaced = read(`jgt-spaced-review-${day}`);
  const fieldwork = read(`jgt-fieldwork-${day}`);
  const guidedSteps = Array.isArray(guided?.done) ? guided.done.length : 0;
  const wordsReviewed = spaced && typeof spaced === 'object'
    ? Object.values(spaced).reduce((sum: number, item: any) => sum + (typeof item?.repetitions === 'number' ? item.repetitions : 0), 0)
    : 0;
  return {
    day,
    guidedSteps,
    podcastComplete: podcast?.done === true,
    quizAttempts: typeof quiz?.attempts === 'number' ? quiz.attempts : 0,
    bestScore: typeof quiz?.bestScore === 'number' ? quiz.bestScore : 0,
    wordsReviewed,
    fieldworkSaved: Boolean(fieldwork && (fieldwork.listeningNote || fieldwork.culturalNote || fieldwork.output)),
    started: Boolean(guided || podcast || quiz || spaced || fieldwork),
  };
}

export default function ProgressSnapshot() {
  const [days, setDays] = useState<DayProgress[]>([]);
  const [ready, setReady] = useState(false);
  const refresh = useCallback(() => {
    setDays(Array.from({ length: 28 }, (_, index) => readDay(index + 1)));
    setReady(true);
  }, []);
  useEffect(() => { refresh(); window.addEventListener('focus', refresh); return () => window.removeEventListener('focus', refresh); }, [refresh]);

  const started = days.filter(day => day.started).length;
  const podcastCount = days.filter(day => day.podcastComplete).length;
  const steps = days.reduce((sum, day) => sum + day.guidedSteps, 0);
  const attempts = days.reduce((sum, day) => sum + day.quizAttempts, 0);
  const reviewed = days.reduce((sum, day) => sum + day.wordsReviewed, 0);
  const fieldworkCount = days.filter(day => day.fieldworkSaved).length;

  return <section className="section" aria-labelledby="progress-snapshot-title">
    <div className="section-top">
      <div><div className="eyebrow">Your learning dashboard · 学習記録</div><h2 id="progress-snapshot-title">Your 28-day journey</h2></div>
      <button type="button" className="button light" onClick={refresh}>Refresh progress</button>
    </div>
    {!ready ? <p>Loading progress from this device…</p> : <>
      <p className="sectionintro">A snapshot of activity saved in this browser. Open a lesson to continue where you left off.</p>
      <div className="grid">
        <article className="tile"><small>Lessons touched</small><h3>{started} / 28</h3><p>Days with saved activity</p></article>
        <article className="tile"><small>Podcast paths completed</small><h3>{podcastCount} / 28</h3><p>Listening journeys marked complete</p></article>
        <article className="tile"><small>Guided steps completed</small><h3>{steps}</h3><p>Across your 28 lessons</p></article>
        <article className="tile"><small>Knowledge-check attempts</small><h3>{attempts}</h3><p>Best score recorded per lesson: {days.filter(day => day.bestScore > 0).length} lessons</p></article>
        <article className="tile"><small>Vocabulary reviews</small><h3>{reviewed}</h3><p>Cards reviewed in spaced revision</p></article>
        <article className="tile"><small>Fieldwork notes</small><h3>{fieldworkCount} / 28</h3><p>Listening, cultural discovery and practical Japanese</p></article>
      </div>
      <div className="grid" style={{ marginTop: 16 }}>
        {days.map(day => <Link className="tile" href={`/learn/${day.day}`} key={day.day}>
          <small>DAY {day.day}{day.started ? ' · IN PROGRESS' : ' · NOT STARTED'}</small>
          <h3>{day.podcastComplete ? 'Podcast complete' : day.started ? 'Continue learning' : 'Begin this theme'}</h3>
          <p>Guided steps: {day.guidedSteps}/6 · Quiz attempts: {day.quizAttempts}{day.quizAttempts ? ` · Best: ${day.bestScore}%` : ''}</p>
          <span className="textlink">Open Day {day.day} →</span>
        </Link>)}
      </div>
      <p className="member-message" style={{ marginTop: 16 }}>Privacy and sync: this dashboard reads the JGT learning activity saved in this browser on this device. It does not upload your notes, combine activity across devices, or replace the member-account progress record. Use “Save learning progress” inside a lesson for the separate account progress feature when signed in.</p>
    </>}
  </section>;
}
