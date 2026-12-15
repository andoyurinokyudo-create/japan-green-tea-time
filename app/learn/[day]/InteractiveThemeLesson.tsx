'use client';

import { useEffect, useState } from 'react';
import { gradeThemeQuizAttempt } from '../../actions/theme-quiz';
import { saveWritingDraft } from '../../actions/learning';
import { saveThemeVocabulary } from '../../actions/vocabulary';
import type { LessonLevel, PublicThemeLesson } from '../../../data/interactive-lessons';

function getYouTubeId(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'youtu.be') return parsed.pathname.slice(1);
    if (parsed.hostname.endsWith('youtube.com')) return parsed.searchParams.get('v');
  } catch { return null; }
  return null;
}

export default function InteractiveThemeLesson({ lesson, level, initialWritingDraft = '' }: { lesson: PublicThemeLesson; level: LessonLevel; initialWritingDraft?: string }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizResult, setQuizResult] = useState<{score:number;total:number;feedback:{correct:boolean;explanation:string}[];savedToAccount:boolean;message:string}|null>(null);
  const [checking, setChecking] = useState(false);
  const [quizError, setQuizError] = useState('');
  const [writing, setWriting] = useState('');
  const [draftStatus, setDraftStatus] = useState('Loading your saved draft…');
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [lastScore, setLastScore] = useState<number | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [storageReady, setStorageReady] = useState(false);
  const storageKey = `jgt-lesson-v1-${lesson.day}-${level}`;
  const questions = lesson.questions[level];

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as { version?: number; writing?: string; bestScore?: number | null; lastScore?: number | null; attempts?: number };
        if (parsed.version === 1) {
          const localWriting=typeof parsed.writing === 'string' ? parsed.writing : '';
          setWriting(initialWritingDraft || localWriting);
          setBestScore(typeof parsed.bestScore === 'number' ? parsed.bestScore : null);
          setLastScore(typeof parsed.lastScore === 'number' ? parsed.lastScore : null);
          setAttempts(typeof parsed.attempts === 'number' ? parsed.attempts : 0);
        }
      }
      setDraftStatus('Your draft is saved on this device.');
    } catch {
      setDraftStatus('Local saving is unavailable in this browser. Use Export draft to keep a copy.');
    }
    setStorageReady(true);
  }, [storageKey]);

  const saveLocalRecord = (next: { writing?: string; bestScore?: number | null; lastScore?: number | null; attempts?: number }) => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({
        version: 1,
        writing: next.writing ?? writing,
        bestScore: next.bestScore ?? bestScore,
        lastScore: next.lastScore ?? lastScore,
        attempts: next.attempts ?? attempts,
      }));
      setDraftStatus('Saved on this device.');
    } catch {
      setDraftStatus('Could not save locally. Please export a copy of your draft.');
    }
  };

  const updateWriting = (value: string) => {
    setWriting(value);
    saveLocalRecord({ writing: value });
  };

  const checkAnswers = async () => {
    setChecking(true);
    setQuizError('');
    try {
      if (questions.some((_, index) => !Number.isInteger(answers[index]))) {
        setQuizError('Please choose one answer for every question before checking your work.');
        return;
      }
      const result = await gradeThemeQuizAttempt({day: lesson.day, level, answers: questions.map((_, index) => answers[index])});
      if (!result.ok) { setQuizError(result.message); return; }
      setQuizResult(result);
      const nextAttempts = attempts + 1;
      const nextBest = bestScore === null ? result.score : Math.max(bestScore, result.score);
      setLastScore(result.score);
      setBestScore(nextBest);
      setAttempts(nextAttempts);
      saveLocalRecord({lastScore: result.score, bestScore: nextBest, attempts: nextAttempts});
    } catch {
      setQuizError('We could not check the quiz just now. Your answers are still on screen; please try again.');
    } finally {
      setChecking(false);
    }
  };

  const exportDraft = () => {
    const content = [
      `Japan Green Tea Time · Day ${lesson.day} · ${level}`,
      new Date().toLocaleString(),
      '',
      writing,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `jgt-day-${lesson.day}-${level}-writing.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const speak = (value: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setDraftStatus('Japanese speech is not available in this browser. You can still read the kana and romaji.');
      return;
    }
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
        <div className="dayone-vocab-actions"><button type="button" onClick={() => speak(word.jp)}>▶ Listen</button><form action={saveThemeVocabulary}><input type="hidden" name="theme_day" value={lesson.day}/><input type="hidden" name="learning_level" value={level}/><input type="hidden" name="japanese" value={word.jp}/><button type="submit">＋ Vocabulary</button></form></div>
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
      <form action={saveWritingDraft} className="dayone-writing-form">
        <input type="hidden" name="theme_day" value={lesson.day}/>
        <input type="hidden" name="learning_level" value={level}/>
        <textarea name="draft_text" value={writing} onChange={(event) => updateWriting(event.target.value)} rows={5} maxLength={5000} placeholder="Write your Japanese response here…" style={{width:'100%',padding:'1rem',border:'1px solid var(--line,#d8ddd3)',borderRadius:12,font:'inherit',lineHeight:1.6}} />
        <button type="submit" disabled={!writing.trim()}>Save draft to my JGT account</button>
      </form>
      <div className="dayone-draft-tools">
        <p className="dayone-save-message">{writing.trim().length} characters · {storageReady ? draftStatus : 'Restoring your draft…'} Saved drafts sync to your JGT account when you press Save; an on-device copy is also kept while editing.</p>
        <button type="button" onClick={exportDraft} disabled={!writing.trim()}>Export writing draft</button>
      </div>
      <div className="dayone-note"><strong>Extension · go deeper</strong><p>{lesson.extension}</p></div>
    </section>

    <section className="dayone-section dayone-quiz">
      <div className="eyebrow">06 · PREMIUM MEMBER ASSESSMENT</div><h2>Knowledge check.</h2>
      <p>This quiz is part of your member lesson and is available only after the server has verified your JGT sign-in and learning-level entitlement. Choose one answer for each question. Each answer includes an explanation.</p>
      {questions.map((item,index) => <fieldset key={item.prompt}>
        <legend>{index+1}. {item.prompt}</legend>
        {item.choices.map((choice,choiceIndex) => <label key={choice}><input type="radio" name={'lesson-q-'+index} checked={answers[index]===choiceIndex} onChange={() => {setAnswers(current=>({...current,[index]:choiceIndex}));setQuizResult(null);setQuizError('');}} />{choice}</label>)}
        {quizResult && <div className={quizResult.feedback[index].correct?'correct':'incorrect'}>{quizResult.feedback[index].correct?'Correct. ':'Not quite. '}{quizResult.feedback[index].explanation}</div>}
      </fieldset>)}
      <div className="dayone-quiz-actions">
        <button className="dayone-check" type="button" disabled={Object.keys(answers).length!==questions.length||checking} onClick={checkAnswers}>{checking?'Checking securely…':'Check answers'}</button>
        <button type="button" onClick={() => { setAnswers({}); setQuizResult(null); setQuizError(''); }}>Try again</button>
      </div>
      {quizError && <p className="dayone-save-message" role="alert">{quizError}</p>}
      {quizResult && <p className="dayone-score" role="status">You scored {quizResult.score} out of {quizResult.total}. {quizResult.score===quizResult.total?'Excellent work!':'Read the explanations, review the vocabulary and try again.'} Your latest and best scores are retained on this device. The answer key was checked on the JGT server. {quizResult.message}</p>}
      <p className="dayone-save-message">Attempts on this device: {attempts}{lastScore!==null ? ` · Latest: ${lastScore}/${questions.length}` : ''}{bestScore!==null ? ` · Best: ${bestScore}/${questions.length}` : ''}. This is a practice record, not a certified assessment or account-synced result.</p>
    </section>
  </div>;
}
