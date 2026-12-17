'use client';

import { useEffect, useState } from 'react';
import type { ThemeFieldworkPlan } from '../../../data/theme-fieldwork';

type Props = { day: number; title: string; plan: ThemeFieldworkPlan };

export default function ThemeFieldwork({ day, title, plan }: Props) {
  const [level, setLevel] = useState<'Beginner'|'Intermediate'|'Advanced'>('Beginner');
  const [listeningNote, setListeningNote] = useState('');
  const [culturalNote, setCulturalNote] = useState('');
  const [output, setOutput] = useState('');
  const [saved, setSaved] = useState(false);
  const key = `jgt-fieldwork-${day}`;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const data = JSON.parse(raw);
        if (['Beginner','Intermediate','Advanced'].includes(data.level)) setLevel(data.level);
        if (typeof data.listeningNote === 'string') setListeningNote(data.listeningNote);
        if (typeof data.culturalNote === 'string') setCulturalNote(data.culturalNote);
        if (typeof data.output === 'string') setOutput(data.output);
      }
    } catch {}
  }, [key]);

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify({ level, listeningNote, culturalNote, output, updatedAt: new Date().toISOString() }));
      setSaved(true);
    } catch { setSaved(false); }
  }

  const challenge = level === 'Beginner'
    ? plan.realWorldMission
    : level === 'Intermediate'
      ? `Extend the practical task: ${plan.realWorldMission} Add a reason, a follow-up question and a connected explanation.`
      : plan.advancedExtension;

  return <section className="lesson-practice" aria-labelledby={`fieldwork-${day}-title`}>
    <div className="eyebrow">Your JGT fieldwork · 調べて、考えて、伝える</div>
    <h2 id={`fieldwork-${day}-title`}>Take the episode into the real world.</h2>
    <p>Use these theme-specific prompts after listening to the JGT radio episode. They guide your attention; they are not claims about exact words or facts in an unverified audio transcript.</p>
    <div className="tile" style={{marginTop:16}}>
      <small>01 · Listen with a question</small>
      <h3>What can you notice?</h3>
      <p>{plan.listeningLens}</p>
      <label htmlFor={`fieldwork-listen-${day}`}>Write one detail, word or question from your listening</label>
      <textarea id={`fieldwork-listen-${day}`} rows={3} value={listeningNote} onChange={event=>{setListeningNote(event.target.value);setSaved(false);}} placeholder="I noticed… / I want to find out…"/>
    </div>
    <div className="tile" style={{marginTop:12}}>
      <small>02 · Cultural discovery</small>
      <h3>Look beyond the vocabulary.</h3>
      <p>{plan.culturalInquiry}</p>
      <label htmlFor={`fieldwork-culture-${day}`}>What is your explanation or follow-up question?</label>
      <textarea id={`fieldwork-culture-${day}`} rows={3} value={culturalNote} onChange={event=>{setCulturalNote(event.target.value);setSaved(false);}} placeholder="One thing I learned… / One question I still have…"/>
    </div>
    <div className="tile" style={{marginTop:12}}>
      <small>03 · Put Japanese into action</small>
      <label htmlFor={`fieldwork-level-${day}`}>Choose your challenge level</label>
      <select id={`fieldwork-level-${day}`} value={level} onChange={event=>{setLevel(event.target.value as typeof level);setSaved(false);}}>
        <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
      </select>
      <p>{challenge}</p>
      <label htmlFor={`fieldwork-output-${day}`}>Your response · 日本語で書いてみましょう</label>
      <textarea id={`fieldwork-output-${day}`} rows={5} value={output} onChange={event=>{setOutput(event.target.value);setSaved(false);}} placeholder="Write your Japanese response here. Add romaji or an English note if you need it."/>
      <div style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap',marginTop:12}}>
        <button className="button" type="button" onClick={save}>Save my fieldwork</button>
        {saved&&<span className="tag" role="status">Saved on this device</span>}
      </div>
      <p className="member-message">Your notes are stored in this browser on this device. They are not submitted for grading or synced to your JGT account.</p>
    </div>
  </section>;
}
