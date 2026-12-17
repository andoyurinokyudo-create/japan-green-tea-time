'use client';

import { useEffect, useState } from 'react';
import { podcastEpisodes, confirmedPodcastByDay } from '../../../data/podcast-catalog';

const steps = [
  { title: 'Listen first', prompt: 'Play the podcast before studying. Enjoy the topic; you do not need to understand every word.' },
  { title: 'Discover', prompt: 'What is the episode mainly about? Note one detail, story or cultural point that caught your attention.' },
  { title: 'Understand', prompt: 'Now study the lesson vocabulary and expressions below. Connect each item to something you heard.' },
  { title: 'Listen again', prompt: 'Replay the episode. Can you recognise a word, expression, topic or idea that you missed the first time?' },
  { title: 'Practise', prompt: 'Use one expression from today’s lesson in your own sentence or a short real-life response.' },
  { title: 'Boom!', prompt: 'Say or write three things you can now explain about this theme. Then complete the knowledge check below.' },
];

export default function PodcastFirstLesson({ day }: { day: number }) {
  const [step, setStep] = useState(0);
  const [firstNote, setFirstNote] = useState('');
  const [secondNote, setSecondNote] = useState('');
  const [practice, setPractice] = useState('');
  const [done, setDone] = useState(false);
  const [restored, setRestored] = useState(false);
  const key = `jgt-podcast-first-${day}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        const value = JSON.parse(saved);
        if (typeof value.step === 'number') setStep(Math.max(0, Math.min(5, value.step)));
        if (typeof value.firstNote === 'string') setFirstNote(value.firstNote);
        if (typeof value.secondNote === 'string') setSecondNote(value.secondNote);
        if (typeof value.practice === 'string') setPractice(value.practice);
        if (typeof value.done === 'boolean') setDone(value.done);
      }
    } catch {}
    setRestored(true);
  }, [key]);

  useEffect(() => {
    if (!restored) return;
    try {
      localStorage.setItem(key, JSON.stringify({ step, firstNote, secondNote, practice, done }));
    } catch {}
  }, [key, restored, step, firstNote, secondNote, practice, done]);

  const episode = confirmedPodcastByDay[day];
  return (
    <section className="lesson-practice podcast-first" aria-labelledby="podcast-first-title">
      <div className="eyebrow">Start here · Listen first</div>
      <h2 id="podcast-first-title">Listen to the podcast. Then the Japanese makes sense.</h2>
      <p>Start with Yurino’s podcast. Listen for the story and the ideas first; the lesson will help you unpack the Japanese and culture afterwards.</p>
      {episode ? <p className="tag">Matched podcast episode: {episode}</p> : <p className="tag">Podcast episode match: editorial confirmation needed</p>}
      <div className="jgt-video-embed" style={{ aspectRatio: '16 / 9', minHeight: 220 }}>
        <iframe
          src="https://widget.spreaker.com/player?show_id=7078992&theme=dark&playlist=true"
          title="Japan Green Tea Time podcast playlist"
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media"
          style={{ width: '100%', height: '100%', border: 0 }}
        />
      </div>
      <p className="member-message">Use the player playlist to choose the episode named above. The public catalogue currently exposes these episode titles; where the title does not clearly match a numbered theme, it is deliberately left unassigned rather than guessed.</p>
      <details className="notice" style={{ marginTop: 12 }}><summary><strong>Browse the podcast episode catalogue ({podcastEpisodes.length} listed episodes)</strong></summary><ol>{podcastEpisodes.map((item, index) => <li key={item.title}><strong>{item.title}</strong>{item.date ? ` · ${item.date}` : ''}{item.duration ? ` · ${item.duration}` : ''}{item.note ? <p>{item.note}</p> : null}</li>)}</ol></details>
      <div className="tile" style={{ marginTop: 18 }}>
        <div className="eyebrow">Your listening path · {step + 1} of 6</div>
        <h3>{steps[step].title}</h3>
        <p>{steps[step].prompt}</p>
        {step === 0 && <label className="lesson-field">One thing you noticed (optional)<textarea value={firstNote} onChange={e => setFirstNote(e.target.value)} rows={3} placeholder="A topic, sound, story or word…"/></label>}
        {step === 1 && <label className="lesson-field">What do you think the episode is about?<textarea value={firstNote} onChange={e => setFirstNote(e.target.value)} rows={3} placeholder="Write your first impression…"/></label>}
        {step === 3 && <label className="lesson-field">What did you recognise on the second listen?<textarea value={secondNote} onChange={e => setSecondNote(e.target.value)} rows={3} placeholder="A phrase, detail or idea…"/></label>}
        {step === 4 && <label className="lesson-field">Your Japanese practice<textarea value={practice} onChange={e => setPractice(e.target.value)} rows={3} placeholder="Write a sentence or response using today's Japanese…"/></label>}
        {step === 5 && <div className="notice"><strong>Your quick recap</strong><p>First impression: {firstNote || 'Not added yet.'}</p><p>Second listen: {secondNote || 'Not added yet.'}</p><p>Your practice: {practice || 'Not added yet.'}</p></div>}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
          <button className="button light" onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}>Back</button>
          {step < 5
            ? <button className="button" onClick={() => setStep(s => Math.min(5, s + 1))}>Next step</button>
            : <button className="button" onClick={() => setDone(true)}>{done ? 'Listening path completed' : 'Complete listening path'}</button>}
        </div>
        {done && <p className="member-message" role="status">Boom! Listening path completed. Your notes are saved in this browser on this device.</p>}
      </div>
      <p className="member-message">Your notes are stored in this browser on this device; they are not yet synced to your JGT member account.</p>
    </section>
  );
}
