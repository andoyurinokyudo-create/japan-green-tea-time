'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { getSupabaseBrowserClient } from '../../../lib/supabase/client';
import type { LessonEditorial, LessonLevel } from '../../../data/lesson-content';
import GuidedLessonFlow from './GuidedLessonFlow';
import JapaneseSpeechButton from './JapaneseSpeechButton';
import PodcastFirstLesson from './PodcastFirstLesson';
import SpacedRevision from './SpacedRevision';
import LessonKnowledgeCheck from './LessonKnowledgeCheck';
import ThemeFieldwork from './ThemeFieldwork';
import PodcastComprehension from './PodcastComprehension';
import { themeFieldwork } from '../../../data/theme-fieldwork';
type LessonPreview = Omit<LessonEditorial, 'levels' | 'reflection'> & { levels: Partial<LessonEditorial['levels']>; reflection?: string };

type Question = { id: string; prompt: string; options: unknown; points: number; question_type: string; level: string };
export default function LessonRoom({day,title,japanese,romanji,action,actionRomaji,videos,sourceLinks}:{day:number;title:string;japanese:string;romanji:string;action:string;actionRomaji:string;videos:{url:string;label:string}[];sourceLinks:{url:string;label:string}[]}) {
  const supabase = useMemo(()=>getSupabaseBrowserClient(),[]);
  const [userId,setUserId]=useState<string|null>(null);
  const [lessonId,setLessonId]=useState<string|null>(null);
  const [published,setPublished]=useState(false);
  const [tier,setTier]=useState('free');
  const [lessonContent,setLessonContent]=useState<LessonPreview|null>(null);
  const [lockedLevels,setLockedLevels]=useState<string[]>([]);
  const [questions,setQuestions]=useState<Question[]>([]);
  const [answers,setAnswers]=useState<Record<string,string>>({});
  const [result,setResult]=useState<any>(null);
  const [notice,setNotice]=useState('Loading lesson…');
  const [busy,setBusy]=useState(false);
  const [flashIndex,setFlashIndex]=useState(0);
  const [showMeaning,setShowMeaning]=useState(false);
  const [grammarAnswer,setGrammarAnswer]=useState('');
  const [roleplayStep,setRoleplayStep]=useState(0);
  const [reflectionText,setReflectionText]=useState('');
  useEffect(()=>{let alive=true;(async()=>{
    try {
      const response=await fetch(`/api/lesson/${day}`,{cache:'no-store'});
      const payload=await response.json();
      if(alive&&response.ok){setLessonContent(payload.editorial as LessonPreview);setLockedLevels(payload.lockedLevels??[]);setTier(payload.tier??'free');}
      else if(alive)setNotice(payload.error??'Lesson content is not available right now.');
    } catch {
      if(alive)setNotice('Could not load the lesson content. Please try again.');
    }
    if(!supabase)return;
    const [{data:{user}},{data:lessonIdResult},{data:publicationState}]=await Promise.all([supabase.auth.getUser(),supabase.rpc('get_jgt_lesson_id',{p_day_number:day}),supabase.rpc('get_jgt_lesson_publish_state',{p_day_number:day})]);
    if(!alive)return;setUserId(user?.id??null);
    const resolvedLessonId=lessonIdResult as string | null;setPublished(Boolean(publicationState));if(resolvedLessonId){setLessonId(resolvedLessonId);setNotice('Lesson workspace connected. You can save your progress as you work through the material.');}
    else setNotice('This lesson is being prepared for the member learning room.');
    if(user && resolvedLessonId && publicationState){const {data:q}=await supabase.from('jgt_quiz_questions').select('id,prompt,options,points,question_type,level').eq('lesson_id',resolvedLessonId).order('sort_order');setQuestions((q??[]) as Question[]);}
  })();return()=>{alive=false}},[supabase,day]);
  async function saveProgress(complete=false){if(!supabase||!userId||!lessonId){setNotice('Sign in and wait for the lesson record to load before saving progress.');return;}setBusy(true);const {data:existing}=await supabase.from('jgt_lesson_progress').select('status,progress_percent,completed_at').eq('user_id',userId).eq('lesson_id',lessonId).maybeSingle();const percent=Math.max(existing?.progress_percent??0,complete?100:50);const isComplete=complete||existing?.status==='completed'||percent>=100;const now=new Date().toISOString();const {error}=await supabase.from('jgt_lesson_progress').upsert({user_id:userId,lesson_id:lessonId,status:isComplete?'completed':'in_progress',progress_percent:percent,completed_at:isComplete?(existing?.completed_at??now):null,updated_at:now},{onConflict:'user_id,lesson_id'});setNotice(error?error.message:(isComplete?'Lesson marked complete.':'Your progress has been saved.'));setBusy(false);}
  async function submitQuiz(){if(!supabase||!lessonId){setNotice('Quiz is not available yet for this lesson.');return;}setBusy(true);const {data,error}=await supabase.rpc('submit_jgt_quiz',{p_lesson_id:lessonId,p_answers:answers});if(error)setNotice(error.message);else{await saveProgress(false);setResult(data);setNotice('Your quiz has been marked securely and your lesson progress has been saved.');}setBusy(false);}
  const allowed=tier==='complete'||tier==='lifetime'||tier==='beginner'||tier==='intermediate'||tier==='advanced';
  const visibleLevels=lessonContent?Object.values(lessonContent.levels).filter((level):level is LessonLevel=>Boolean(level)):[];
  const visibleVocabulary=lessonContent?.vocabulary??[];
  if(!lessonContent)return <section className="lesson-room"><p>{notice||'Loading lesson content…'}</p></section>;
  return <section className="lesson-room">
    <div className="lesson-overview"><div className="tag">Day {day} / 28</div><h2>{japanese} · {romanji}</h2><p>Today's action: <strong>{action} — {actionRomaji}</strong></p><p>Build your Japanese through language, stories, listening and real-life practice. These are original preview drafts; the source pages and episode-specific material are still being checked before publication.</p><button className="button" onClick={()=>saveProgress(false)} disabled={busy||!userId}>Save learning progress</button> <button className="button light" onClick={()=>saveProgress(true)} disabled={busy||!userId}>Mark as complete</button><p className="member-message" role="status">{notice}</p></div>
    <PodcastFirstLesson day={day} />
    <PodcastComprehension day={day} />
    {themeFieldwork[day] && <ThemeFieldwork day={day} title={title} plan={themeFieldwork[day]} />}
    {videos.length>0&&<div className="lesson-media"><div className="eyebrow">Watch and discover</div><div className="grid">{videos.map((v,index)=>{const videoId=v.url.split('/').pop()?.split('?')[0];const autoplay=index===0?'?autoplay=1&mute=1&playsinline=1&rel=0':'';return <article className="tile" key={v.url}><h3>{v.label}</h3>{videoId&&<div className="jgt-video-embed"><iframe src={`https://www.youtube-nocookie.com/embed/${videoId}${autoplay}`} title={v.label} loading={index===0?'eager':'lazy'} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>}<p><a className="textlink" href={v.url} target="_blank" rel="noreferrer">Open on YouTube ↗</a></p></article>})}</div></div>}
    <GuidedLessonFlow day={day} title={title} japanese={japanese} romanji={romanji} action={action} actionRomaji={actionRomaji} vocabulary={visibleVocabulary} levels={lessonContent.levels} onProgress={()=>{if(userId&&lessonId)void saveProgress(false);}} />
    <SpacedRevision day={day} vocabulary={visibleVocabulary} />
    <LessonKnowledgeCheck day={day} vocabulary={visibleVocabulary} phrase={lessonContent.phrase} levels={lessonContent.levels} />
    <div className="lesson-practice">
      {sourceLinks.length>0&&<div><div className="eyebrow">Original JGT source material</div>{sourceLinks.map((source)=><p key={source.url}><a className="textlink" href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a></p>)}</div>}
      <div className="eyebrow">The lesson · 本日のレッスン</div>
      <h2>Discover the theme.</h2>
      <p>{lessonContent.overview}</p>
      <div className="tag">Flexible pace · 10–15 min quick review · 30–45 min deeper study</div>
      <div className="notice"><strong>Cultural note</strong><p>{lessonContent.culturalNote}</p></div>
      <div className="tile" style={{marginTop:20}}>
        <small>Useful expression · 使える表現</small>
        <h3>{lessonContent.phrase.japanese}</h3>
        <p>{lessonContent.phrase.romaji}</p>
        <p>{lessonContent.phrase.meaning}</p>
        <JapaneseSpeechButton text={lessonContent.phrase.japanese} label="Listen to this phrase" />
      </div>
      {day===1&&tier==='free'&&<div className="tag">Free sample lesson · 無料サンプル</div>}
      <div className="eyebrow" style={{marginTop:28}}>Vocabulary · 語彙</div>
      <div className="grid">{visibleVocabulary.map((word)=><article className="tile" key={word.japanese}><h3>{word.japanese}</h3><p>{word.kana} · {word.romaji}</p><small>{word.meaning}</small><div style={{marginTop:12}}><JapaneseSpeechButton text={word.japanese} label="Listen" /></div></article>)}</div>
      <div className="eyebrow" style={{marginTop:28}}>Romaji reading guide · ローマ字</div>
      <div className="notice">
        <p>Romaji is a pronunciation bridge, not a replacement for kana and kanji. Read the Japanese first, then use romaji to check the sound.</p>
        <ul>
          <li>Vowels are consistent: a, i, u, e, o.</li>
          <li>Long vowels may be shown with macrons, such as ō and ū.</li>
          <li>A small っ usually doubles the following consonant.</li>
          <li>ん is written n; an apostrophe can clarify it before a vowel or y sound.</li>
        </ul>
      </div>
      <div className="eyebrow" style={{marginTop:28}}>Listen and repeat · 聞いて、くり返そう</div>
      <div className="notice">
        <strong>Japanese pronunciation support</strong>
        <p>Use the Listen buttons for generated Japanese speech on the words and phrases in this lesson. The voice is supplied by your device or browser; it is not a recording by Yurino or a native-speaker tutor. Voice quality and availability can vary by device.</p>
        <p>Your JGT podcast episodes remain the main authentic listening material. Play the featured episode above, then use these short examples to practise individual sounds and expressions.</p>
        <JapaneseSpeechButton text={lessonContent.phrase.japanese} label="Listen to today’s key phrase" />
      </div>
      <div className="eyebrow" style={{marginTop:28}}>Choose your learning depth</div>
      <div className="grid">
        {visibleLevels.map((level)=><article className="tile" key={level.label}>
          <small>{level.label} · {level.jlpt}</small>
          <h3>{level.focus}</h3>
          <p><strong>Language focus</strong><br/>{level.grammar}</p>
          <p><strong>Try it</strong><br/>{level.practice}</p>
        </article>)}
      </div>
      {lockedLevels.length>0&&<div className="notice" style={{marginTop:20}}>
        <strong>{tier==='free'?'Unlock the full learning pathway':'Explore all three levels'}</strong>
        <p>{tier==='free'?'This is a free theme preview. The full lesson pathways and premium learning materials are available with a JGT membership. Day 1 is the free sample lesson.':`Your ${tier} membership includes the ${tier} pathway. The Complete membership opens Beginner, Intermediate and Advanced together.`}</p>
        <p><Link className="textlink" href="/membership">View JGT membership levels →</Link></p>
      </div>}
      {lessonContent.reflection&&<div className="notice" style={{marginTop:20}}><strong>Your reflection</strong><p>{lessonContent.reflection}</p></div>}
    </div>
    <div className="lesson-practice"><div className="eyebrow">Practice room</div><h2>Put your Japanese into action.</h2><p>Use the vocabulary and phrases from the theme to create a short conversation. Your saved progress will be available when you return.</p><div className="notice">This preview includes three learning levels and a starter practice task. Japanese speech playback is generated by the learner’s device; your podcast remains the main authentic audio source. Original episode-specific notes are still being checked.</div></div>
    {day===2&&<div className="lesson-practice">
      <div className="eyebrow">Interactive study · 体験してみよう</div>
      <h2>Make the language yours.</h2>
      <p>Work through these short activities in order. Try to answer before revealing the explanation.</p>
      <div className="tile" style={{marginTop:20}}>
        <small>01 · Vocabulary flashcards</small>
        <h3>{visibleVocabulary[flashIndex]?.japanese??'飲み物'}</h3>
        <p>{visibleVocabulary[flashIndex]?.kana??'のみもの'} · {visibleVocabulary[flashIndex]?.romaji??'nomimono'}</p>
        {showMeaning&&<p><strong>{visibleVocabulary[flashIndex]?.meaning}</strong></p>}
        <button className="button light" onClick={()=>setShowMeaning(v=>!v)}>{showMeaning?'Hide meaning':'Reveal meaning'}</button>
        <button className="button" onClick={()=>{setFlashIndex(i=>(i+1)%Math.max(visibleVocabulary.length,1));setShowMeaning(false)}}>Next card</button>
        <p className="member-message">Card {flashIndex+1} of {Math.max(visibleVocabulary.length,1)} · Say the Japanese aloud before revealing the meaning.</p>
      </div>
      <div className="tile" style={{marginTop:16}}>
        <small>02 · Grammar in context</small>
        <h3>How would you politely order green tea?</h3>
        <p>Choose the most natural beginner-level phrase.</p>
        {['緑茶をください。','緑茶がください。','緑茶にください。'].map(option=><label className="lesson-option" key={option}><input type="radio" name="day2-grammar" checked={grammarAnswer===option} onChange={()=>setGrammarAnswer(option)}/>{option}</label>)}
        {grammarAnswer&&<div className="notice"><strong>{grammarAnswer==='緑茶をください。'?'Correct — well done.':'Not quite. Try again.'}</strong><p>ください asks for something. Mark the item being requested with を: 緑茶をください (Green tea, please).</p></div>}
      </div>
      <div className="tile" style={{marginTop:16}}>
        <small>03 · Café role-play</small>
        <h3>{['You enter a café. Greet the staff.','The staff asks what you would like. Order an iced coffee.','Ask what drink the café recommends.'][roleplayStep]}</h3>
        <p>{['こんにちは。','アイスコーヒーをください。','おすすめの飲み物は何ですか。'][roleplayStep]}</p>
        <p><strong>Romaji:</strong> {['Konnichiwa.','Aisu kōhī o kudasai.','Osusume no nomimono wa nan desu ka?'][roleplayStep]}</p>
        <p>{['Hello.','An iced coffee, please.','What drink do you recommend?'][roleplayStep]}</p>
        <button className="button" onClick={()=>setRoleplayStep(s=>(s+1)%3)}>{roleplayStep===2?'Restart role-play':'Next turn'}</button>
      </div>
      <div className="tile" style={{marginTop:16}}>
        <small>04 · Speaking and writing challenge</small>
        <h3>Describe a drink you enjoy.</h3>
        <p>Write two or three sentences. Include its name, taste or aroma, and when you like to drink it.</p>
        <textarea value={reflectionText} onChange={e=>setReflectionText(e.target.value)} rows={4} placeholder="私が好きな飲み物は…"/>
        <p className="member-message">{reflectionText.trim().length} characters · Your draft stays in this browser session; save your own copy before leaving.</p>
      </div>
    </div>}
    <div className="lesson-quiz"><div className="eyebrow">Member challenge</div><h2>Knowledge check</h2>{!published?<p>This lesson is still in editorial review. Its quiz will unlock after the lesson is approved and published.</p>:!userId?<p><Link href="/your-jgt-space">Sign in</Link> to check your membership and access any available quizzes.</p>:!allowed?<p>Quiz access requires an active JGT membership. <Link href="/membership">Explore membership →</Link></p>:questions.length===0?<p>No quiz questions have been approved for this lesson yet. Quiz content will appear here once added.</p>:<>{questions.map((q,i)=><div className="lesson-question" key={q.id}><h3>{i+1}. {q.prompt}</h3>{Array.isArray(q.options)&&q.options.map((opt:any,index:number)=><label className="lesson-option" key={index}><input type="radio" name={q.id} checked={answers[q.id]===opt} onChange={()=>setAnswers(a=>({...a,[q.id]:opt}))}/>{String(opt)}</label>)}</div>)}<button className="button" onClick={submitQuiz} disabled={busy||Object.keys(answers).length!==questions.length}>Submit answers</button>{result&&<div className="notice"><strong>Score: {result.score} / {result.max_score} ({result.percentage}%).</strong><ul>{Array.isArray(result.feedback)&&result.feedback.map((item:any,index:number)=><li key={item.question_id??index}><strong>{item.correct?'Correct':'Review this answer'}</strong>{item.explanation&&<p>{item.explanation}</p>}{item.feedback&&item.feedback!=='{}'&&<p>{typeof item.feedback==='string'?item.feedback:JSON.stringify(item.feedback)}</p>}</li>)}</ul></div>}</>}
    </div>
  </section>;
}
