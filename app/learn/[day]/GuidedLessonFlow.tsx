'use client';

import { useEffect, useMemo, useState } from 'react';
import type { LessonEditorial } from '../../../data/lesson-content';

type Word = { japanese: string; kana?: string; romaji: string; meaning: string };
type Props = { day:number; title:string; japanese:string; romanji:string; action:string; actionRomaji:string; vocabulary:Word[]; levels: Partial<LessonEditorial['levels']>; onProgress?:()=>void };

const stages = [
  { label:'Prepare', title:'Set your intention', intro:'Choose what you want to get out of this theme. Your level is a starting point, not a gate.' },
  { label:'Discover', title:'Notice before you study', intro:'Look at the featured material above. Note a word, image or cultural detail that caught your attention.' },
  { label:'Learn', title:'Build the language', intro:'Study the key words, then say each one aloud. Read Japanese first and use romaji as a pronunciation aid.' },
  { label:'Practise', title:'Try a real-life conversation', intro:'Imagine you are in Japan and need to use today’s language naturally. Write what you would say first.' },
  { label:'Reflect', title:'Make it your own', intro:'Write a short response. It can be a sentence, a question you would ask, or a detail you want to remember.' },
  { label:'Review', title:'Choose your next step', intro:'Finish with a short self-check and decide what you want to revisit next time.' }
];

export default function GuidedLessonFlow({day,title,japanese,romanji,action,actionRomaji,vocabulary,levels,onProgress}:Props) {
  const [stage,setStage]=useState(0);
  const [level,setLevel]=useState('Beginner');
  const [goal,setGoal]=useState('Use this theme confidently in everyday Japan');
  const [card,setCard]=useState(0);
  const [answer,setAnswer]=useState('');
  const [roleplayResponse,setRoleplayResponse]=useState('');
  const [revealed,setRevealed]=useState(false);
  const [reflection,setReflection]=useState('');
  const [done,setDone]=useState<string[]>([]);
  const [restored,setRestored]=useState(false);
  const storageKey=`jgt-guided-lesson-${day}`;
  useEffect(()=>{try{const saved=window.localStorage.getItem(storageKey);if(saved){const data=JSON.parse(saved);if(typeof data.stage==='number')setStage(Math.min(5,Math.max(0,data.stage)));if(typeof data.level==='string')setLevel(data.level);if(typeof data.goal==='string')setGoal(data.goal);if(typeof data.card==='number')setCard(Math.max(0,data.card));if(typeof data.answer==='string')setAnswer(data.answer);if(typeof data.roleplayResponse==='string')setRoleplayResponse(data.roleplayResponse);if(typeof data.reflection==='string')setReflection(data.reflection);if(Array.isArray(data.done))setDone(data.done.filter((v:unknown)=>typeof v==='string'));}}catch{}setRestored(true);},[storageKey]);
  useEffect(()=>{if(!restored)return;try{window.localStorage.setItem(storageKey,JSON.stringify({stage,level,goal,card,answer,roleplayResponse,reflection,done,updatedAt:new Date().toISOString()}));}catch{}},[restored,storageKey,stage,level,goal,card,answer,roleplayResponse,reflection,done]);
  const words=useMemo(()=>vocabulary.length?vocabulary:[{japanese,kana:japanese,romaji:romanji,meaning:title}], [vocabulary,japanese,romanji,title]);
  const current=words[card%words.length];
  const mark=(key:string)=>setDone(old=>old.includes(key)?old:[...old,key]);
  const levelKey: Record<string, 'beginner'|'intermediate'|'advanced'> = { Beginner:'beginner', Intermediate:'intermediate', Advanced:'advanced' };
  const selectedLevel = levels[levelKey[level]];
  const levelFocus:Record<string,string>={Beginner:'Build confidence with core words, clear models and guided sentences.',Intermediate:'Build independence with longer responses, natural expressions and connected ideas.',Advanced:'Explore nuance, register, cultural interpretation and spontaneous expression.'};
  return <section className="guided-flow" aria-label="Guided lesson journey">
    <div className="guided-heading"><div className="eyebrow">Your guided learning journey · 学習ガイド</div><h2>Learn actively, at your own pace.</h2><p>Day {day} · {title} · {japanese} ({romanji})</p></div>
    <div className="guided-progress" aria-label={`Step ${stage+1} of ${stages.length}`}>
      {stages.map((item,i)=><button key={item.label} className={i===stage?'guided-step active':done.includes(item.label)?'guided-step complete':'guided-step'} onClick={()=>setStage(i)} aria-current={i===stage?'step':undefined}><span>{String(i+1).padStart(2,'0')}</span>{item.label}</button>)}
    </div>
    <article className="guided-panel">
      <div className="eyebrow">Step {stage+1} / {stages.length}</div><h3>{stages[stage].title}</h3><p>{stages[stage].intro}</p>
      {stage===0&&<div className="guided-fields">
        <label>Choose your learning level<select value={level} onChange={e=>setLevel(e.target.value)}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label>
        <p className="guided-note">{selectedLevel?.focus ?? levelFocus[level]}</p>{selectedLevel&&<div className="notice"><strong>{selectedLevel.label} · {selectedLevel.jlpt}</strong><p><strong>Language target:</strong> {selectedLevel.grammar}</p><p><strong>Today’s challenge:</strong> {selectedLevel.practice}</p></div>}
        <label>Today’s personal goal<select value={goal} onChange={e=>setGoal(e.target.value)}><option>Use this theme confidently in everyday Japan</option><option>Understand the culture behind this theme</option><option>Improve my listening and pronunciation</option><option>Prepare for JLPT study</option><option>Challenge myself with advanced Japanese</option></select></label>
      </div>}
      {stage===1&&<div className="guided-task"><strong>Observation prompt</strong><p>Before reading the explanation, what do you already associate with {title.toLowerCase()} in Japan?</p><textarea value={reflection} onChange={e=>setReflection(e.target.value)} rows={3} placeholder="A first thought, word or question…"/></div>}
      {stage===2&&<div className="guided-flashcard"><div className="guided-card-count">WORD {card+1} OF {words.length}</div><div className="guided-kanji">{current.japanese}</div><p>{current.kana} · {current.romaji}</p>{revealed?<div className="guided-meaning">{current.meaning}</div>:<button className="button light" onClick={()=>setRevealed(true)}>Reveal meaning</button>}<div className="guided-actions"><button className="button light" onClick={()=>{setCard((card+words.length-1)%words.length);setRevealed(false)}}>Previous</button><button className="button" onClick={()=>{setCard((card+1)%words.length);setRevealed(false)}}>Next word</button></div><p className="guided-note">Read the Japanese aloud before revealing the meaning. Repeat it once in a short sentence.</p></div>}
      {stage===3&&<div className="guided-task"><strong>Role-play · ロールプレイ</strong><p>You are speaking with someone in Japan about <b>{title.toLowerCase()}</b>. {selectedLevel?.practice ?? 'Start the conversation with a question or polite request.'} Use today’s action <b>{action} ({actionRomaji})</b> where it fits.</p><p className="guided-note">{selectedLevel?.grammar ?? (level==='Beginner'?'Use a short sentence. You can begin with すみません or ～は何ですか。':level==='Intermediate'?'Add a reason, preference or follow-up question to keep the conversation going.':'Aim for natural phrasing, an appropriate level of politeness and a follow-up that shows cultural awareness.')}</p><textarea value={roleplayResponse} onChange={e=>setRoleplayResponse(e.target.value)} rows={4} placeholder="あなたの番です。日本語で書いてみましょう…"/><p className="guided-note">Tip: say your response aloud before moving on. This is a self-practice activity, not an AI-graded speaking test.</p><label className="guided-fields">Extra written practice<textarea value={answer} onChange={e=>setAnswer(e.target.value)} rows={2} placeholder="Write one more sentence using today’s action verb…"/></label></div>}
      {stage===4&&<div className="guided-task"><strong>Reflection</strong><p>What is one expression, cultural detail or question you want to remember from {title}?</p><textarea value={reflection} onChange={e=>setReflection(e.target.value)} rows={4} placeholder="今日、私は…"/></div>}
      {stage===5&&<div className="guided-task"><strong>Your next-step plan</strong><p><b>Level:</b> {level}</p><p><b>Goal:</b> {goal}</p><p><b>Vocabulary reviewed:</b> {done.includes('Learn')?'Yes':'Not yet — revisit the Learn step'}</p><p><b>Your role-play opening:</b> {roleplayResponse.trim()||'Not written yet'}</p><p><b>Self-check:</b> {/[ぁ-んァ-ン一-龯]/.test(roleplayResponse)?'Japanese script detected — read it aloud and check the politeness level.':'Try adding at least one Japanese expression, then read it aloud.'}</p><p><b>Your practice sentence:</b> {answer.trim()||'Not written yet'}</p><p className="guided-note">Your written answers and lesson choices are saved in this browser on this device. They are not yet synced across devices or saved to your member account. The course quiz and any approved assessment appear below. This guided flow does not award a certificate by itself.</p></div>}
      <div className="guided-footer"><button className="button light" disabled={stage===0} onClick={()=>setStage(s=>s-1)}>Back</button><button className="button" onClick={()=>{mark(stages[stage].label);setStage(s=>Math.min(stages.length-1,s+1));onProgress?.()}}>{stage===stages.length-1?'Review this step':'Continue'}</button></div>
    </article>
  </section>;
}
