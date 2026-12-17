'use client';

import { useEffect, useState } from 'react';
import { podcastAssessments, type PodcastQuestion } from '../../../data/podcast-assessments';

type FeedStatus = {
  status: string;
  title?: string;
  episodeLink?: string;
  transcript?: { url: string; type: string; language: string } | null;
  message: string;
};

export default function PodcastComprehension({ day }: { day: number }) {
  const assessment = podcastAssessments[day];
  const [feed, setFeed] = useState<FeedStatus | null>(null);
  const [loading, setLoading] = useState(Boolean(assessment));
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!assessment) return;
    let active = true;
    fetch(`/api/podcast-transcripts?day=${day}`)
      .then(response => response.json())
      .then(data => { if (active) setFeed(data); })
      .catch(() => { if (active) setFeed({ status: 'feed_unavailable', message: 'The podcast feed could not be checked. Please use the episode player above.' }); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [day, assessment]);

  if (!assessment) return null;
  const questions: PodcastQuestion[] = assessment.questions;
  const score = questions.filter((question, index) => answers[index] === question.answer).length;
  const ready = assessment.transcriptStatus === 'ready' && questions.length > 0;

  return <section className="lesson-practice" aria-labelledby={`podcast-comprehension-${day}`}>
    <div className="eyebrow">Listening comprehension · 聞き取り</div>
    <h2 id={`podcast-comprehension-${day}`}>What did the episode actually say?</h2>
    <p>This assessment is reserved for details verified against the matching episode transcript. It is separate from the general vocabulary quiz.</p>
    {loading ? <p className="member-message">Checking the episode’s public transcript metadata…</p> : <>
      <div className="notice" style={{marginTop:12}}>
        <strong>{feed?.status === 'transcript_link_found' ? 'Transcript link found — editorial review needed' : feed?.status === 'feed_unavailable' ? 'Podcast feed temporarily unavailable' : 'Transcript not yet published or discoverable'}</strong>
        <p>{feed?.message ?? 'No transcript metadata is currently available.'}</p>
        {feed?.title && <p><strong>Feed episode:</strong> {feed.title}</p>}
        {feed?.transcript && <p><a href={feed.transcript.url} target="_blank" rel="noreferrer">Open episode transcript</a> · {feed.transcript.type} · {feed.transcript.language}</p>}
        {feed?.episodeLink && <p><a href={feed.episodeLink} target="_blank" rel="noreferrer">Open this episode on Spreaker</a></p>}
      </div>
      {ready ? <>
        <h3>Episode questions</h3>
        {questions.map((question, index) => <div className="tile" key={index} style={{marginTop:12}}>
          <small>{question.level} · {question.evidence}</small>
          <h3>{question.prompt}</h3>
          {question.options.map(option => <label className="lesson-option" key={option}>
            <input type="radio" name={`podcast-${day}-${index}`} checked={answers[index] === option} disabled={submitted} onChange={() => setAnswers(current => ({...current,[index]:option}))}/>
            {option}
          </label>)}
          {submitted && <div className="notice"><strong>{answers[index] === question.answer ? 'Correct' : `Answer: ${question.answer}`}</strong><p>{question.explanation}</p></div>}
        </div>)}
        {!submitted ? <button className="button" style={{marginTop:14}} disabled={Object.keys(answers).length !== questions.length} onClick={() => setSubmitted(true)}>Check listening answers</button> : <div className="tag" style={{marginTop:14}}>Score: {score} / {questions.length}</div>}
      </> : <p className="member-message">No episode-specific questions have been published yet. The assessment will appear here only after the transcript has been checked and its questions approved. Your current lesson quiz still tests the separate vocabulary and expressions.</p>}
    </>}
  </section>;
}
