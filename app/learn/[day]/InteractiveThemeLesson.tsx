'use client';

import { useMemo, useState } from 'react';
import type { LessonLevel, ThemeLesson } from '../../../data/interactive-lessons';

function getYouTubeId(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'youtu.be') return parsed.pathname.slice(1);
    if (parsed.hostname.endsWith('youtube.com')) return parsed.searchParams.get('v');
  } catch { return null; }
  return null;
}

export default function InteractiveThemeLesson({ lesson, level }: { lesson: ThemeLesson; level: LessonLevel }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [writing, setWriting] = useState('');
  const questions = lesson.questions[level];
  const score = useMemo(() => questions.filter((item, index) => answers[index] === item.answer).length, [answers, questions]);
  const speak = (value: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(value);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  };
  const jlptBand = level === 'beginner' ? 'N5–N4 foundation' : level === 'intermediate' ? 'N3–N2 development' : 'N2–N1 nuance and independent use';
  const levelChallenge = level === 'beginner'
    ? 'Use at least three vocabulary items with the readings visible. Build three short sentences, then say the roleplay aloud once.'
    : level === 'intermediate'
      ? 'Complete the roleplay without reading every line. Add a reason, comparison or follow-up question and connect two ideas with a natural conjunction.'
      : 'Rework the roleplay for a different relationship or setting. Explain one register choice, one cultural qualification and one alternative way to express the same idea.';
  const guidance = level === 'beginner'
    ? 'Use the readings and romaji as support. Try saying each phrase aloud before checking the translation.'
    : level === 'intermediate'
      ? 'Try to answer in full sentences. Add a reason, comparison or follow-up question where appropriate.'
      : 'Work independently, explain nuance and qualify interpretations. A longer answer is not automatically a better answer.';
  return <div className="dayone">
    <section className="dayone-hero">
      <div className="eyebrow">DAY {String(lesson.day).padStart(2,'0')} · JGT INTERACTIVE LESSON</div>
      <p className="dayone-kanji">{lesson.day === 8 ? '関西' : lesson.day === 15 ? '温泉' : lesson.day === 27 ? '健康' : lesson.day === 28 ? 'スポーツ' : ''}</p>
      <h2>{lesson.outcome}</h2>
      <p>{guidance}</p>
      <p className="dayone-meta">Approximate JLPT study band: {jlptBand}. This is a learning guide, not an official JLPT syllabus mapping.</p>
      <div className="dayone-meta">{level.charAt(0).toUpperCase()+level.slice(1)} pathway · 28-day programme</div>
    </section>

    <section className="dayone-section">
      <div className="eyebrow">01 · DISCOVER THE THEME</div><h2>The story behind the subject.</h2>
      <p>{lesson.story}</p>
      <div className="dayone-note"><strong>Cultural context</strong><p>{lesson.culture}</p></div>
      <div className="dayone-note"><strong>A detail to notice</strong><p>{lesson.niche}</p></div>
    </section>

    <section className="dayone-section">
      <div className="eyebrow">02 · LEARN THE LANGUAGE</div><h2>Vocabulary notebook.</h2>
      <p>Listen to the Japanese pronunciation using your device’s available Japanese speech voice. This is text-to-speech, not a recording of Yurino or a native speaker.</p>
      <div className="dayone-vocab">{lesson.vocabulary.map((word) => <article key={word.jp}>
        <div><strong lang="ja">{word.jp}</strong><span>{word.reading} · {word.romaji}</span><p>{word.meaning}</p></div>
        <div className="dayone-vocab-actions"><button type="button" onClick={() => speak(word.jp)}>▶ Listen</button></div>
      </article>)}</div>
      <div className="dayone-note"><strong>Grammar focus · {lesson.grammar.pattern}</strong><p>{lesson.grammar.explanation}</p><p lang="ja"><strong>{lesson.grammar.example}</strong></p><p>{lesson.grammar.translation}</p><button type="button" onClick={() => speak(lesson.grammar.example)}>▶ Hear the example</button></div>
    </section>

    <section className="dayone-section">
      <div className="eyebrow">03 · LISTEN AND NOTICE</div><h2>Listen for meaning.</h2>
      <p>{lesson.listening}</p>
      <p className="dayone-save-message">Audio in this draft: device Japanese text-to-speech plus the original linked JGT media where supplied. Yurino and native-speaker studio recordings are not embedded yet; TTS is not presented as either speaker’s voice.</p>
      <ul className="dayone-etiquette"><li>Write down three words you recognise.</li><li>Note one phrase that communicates a request, opinion or action.</li><li>Explain what you understood without inventing words that were not in the recording.</li></ul>
      <div className="dayone-media">
        <h3>Your JGT media library · Day {lesson.day}</h3>
        <p>Watch the original videos alongside the lesson. Where a podcast or source page is listed, open it for the full episode or supporting material.</p>
        {lesson.media.map((item) => {
          const videoId = getYouTubeId(item.url);
          return <div key={item.url} className="dayone-media-item">
            {videoId && <div className="dayone-video"><iframe src={`https://www.youtube-nocookie.com/embed/${videoId}`} title={item.label} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>}
            <p><a href={item.url} target="_blank" rel="noreferrer">{item.label} ↗</a></p>
          </div>;
        })}
        <div className="dayone-note">
          <strong>Continue with Yurino and JGT</strong>
          <p><a href="https://www.youtube.com/@JapanGreenTeaTime" target="_blank" rel="noreferrer">Japan Green Tea Time on YouTube ↗</a></p>
          <p><a href="https://www.spreaker.com/podcast/japan-green-tea-time--7078992" target="_blank" rel="noreferrer">JGT podcast library on Spreaker ↗</a></p>
          <p><a href="https://www.instagram.com/yurinoeats" target="_blank" rel="noreferrer">Yurino’s Instagram · behind-the-scenes and food culture ↗</a></p>
        </div>
      </div>
    </section>

    <section className="dayone-section">
      <div className="eyebrow">04 · PRACTISE IN CONTEXT</div><h2>{lesson.roleplay.situation}</h2>
      <div className="dayone-dialogue">{lesson.roleplay.lines.map((line,index) => <article key={index}>
        <small>{line.speaker}</small><div><strong lang="ja">{line.jp}</strong><p>{line.en}</p></div><button type="button" onClick={() => speak(line.jp)} aria-label={'Listen to '+line.jp}>▶</button>
      </article>)}</div>
      <div className="dayone-note"><strong>Speaking challenge</strong><p>{lesson.speaking}</p></div>
      <div className="dayone-note"><strong>{level.charAt(0).toUpperCase()+level.slice(1)} performance task</strong><p>{levelChallenge}</p></div>
    </section>

    <section className="dayone-section">
      <div className="eyebrow">05 · CREATE YOUR OWN RESPONSE</div><h2>Writing studio.</h2>
      <p>{lesson.writing}</p>
      <textarea value={writing} onChange={(event) => setWriting(event.target.value)} rows={5} maxLength={2000} placeholder="Write your Japanese response here…" style={{width:'100%',padding:'1rem',border:'1px solid var(--line,#d8ddd3)',borderRadius:12,font:'inherit',lineHeight:1.6}} />
      <p className="dayone-save-message">{writing.trim().length} characters · Your draft stays in this page and is not submitted or saved to your account.</p>
      <div className="dayone-note"><strong>Extension · go deeper</strong><p>{lesson.extension}</p></div>
    </section>

    <section className="dayone-section dayone-quiz">
      <div className="eyebrow">06 · PREMIUM MEMBER ASSESSMENT</div><h2>Knowledge check.</h2>
      <p>This quiz is part of your member lesson and is available only after the server has verified your JGT sign-in and learning-level entitlement. Choose one answer for each question. Each answer includes an explanation.</p>
      {questions.map((item,index) => <fieldset key={item.prompt}>
        <legend>{index+1}. {item.prompt}</legend>
        {item.choices.map((choice,choiceIndex) => <label key={choice}><input type="radio" name={'lesson-q-'+index} checked={answers[index]===choiceIndex} onChange={() => {setAnswers(current=>({...current,[index]:choiceIndex}));setChecked(false);}} />{choice}</label>)}
        {checked && <div className={answers[index]===item.answer?'correct':'incorrect'}>{answers[index]===item.answer?'Correct. ':'Not quite. '}{item.explanation}</div>}
      </fieldset>)}
      <button className="dayone-check" type="button" disabled={Object.keys(answers).length!==questions.length} onClick={() => setChecked(true)}>Check answers</button>
      {checked && <p className="dayone-score" role="status">You scored {score} out of {questions.length}. {score===questions.length?'Excellent work!':'Read the explanations, review the vocabulary and try again.'} This is an on-page practice score, not a saved or certified assessment.</p>}
    </section>
  </div>;
}
