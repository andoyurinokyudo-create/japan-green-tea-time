'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { getSupabaseBrowserClient } from '../../lib/supabase/client';
import { siteData } from '../../data/site';

type Membership = { tier: string; status: string; starts_at: string | null; expires_at: string | null; created_at?: string };
type Progress = { lesson_id: string; status: string; progress_percent: number | null; completed_at: string | null };

export default function MemberSpace() {
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [mode, setMode] = useState<'signin'|'signup'|'recovery'>('signin');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [membership, setMembership] = useState<Membership | null>(null);
  const [progress, setProgress] = useState<Progress[]>([]);
  const [lessonDays, setLessonDays] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function refresh() {
    if (!supabase) { setLoading(false); return; }
    const { data: { user } } = await supabase.auth.getUser();
    setUserEmail(user?.email ?? null);
    if (!user) { setMembership(null); setProgress([]); setLoading(false); return; }
    const [{ data: memberships }, { data: rows }, { data: lessons }] = await Promise.all([
      supabase.from('jgt_memberships').select('tier,status,starts_at,expires_at,created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5),
      supabase.from('jgt_lesson_progress').select('lesson_id,status,progress_percent,completed_at').eq('user_id', user.id),
      supabase.rpc('get_jgt_lesson_index'),
    ]);
    const now = Date.now();
    const active = ((memberships ?? []) as Membership[]).filter((m) => m.status === 'active' && (!m.starts_at || new Date(m.starts_at).getTime() <= now) && (!m.expires_at || new Date(m.expires_at).getTime() > now)).sort((a,b) => { const aPriority=a.tier==='complete'||a.tier==='lifetime'?0:1; const bPriority=b.tier==='complete'||b.tier==='lifetime'?0:1; return aPriority-bPriority || new Date(b.created_at??0).getTime()-new Date(a.created_at??0).getTime(); })[0];
    setMembership(active ?? null);
    setProgress((rows ?? []) as Progress[]);
    setLessonDays(Object.fromEntries((lessons ?? []).map((lesson: {lesson_id:string;day_number:number}) => [lesson.lesson_id, lesson.day_number])));
    setLoading(false);
  }

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    void refresh();
    const { data: listener } = supabase.auth.onAuthStateChange(() => { queueMicrotask(() => { void refresh(); }); });
    return () => listener.subscription.unsubscribe();
  }, [supabase]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true); setMessage('');
    let error: { message: string } | null = null;
    let confirmationRequired = false;
    if (mode === 'signup') {
      const result = await supabase.auth.signUp({ email, password, options: { data: { display_name: displayName, preferred_language: 'en' }, emailRedirectTo: window.location.origin + '/auth/callback' } });
      error = result.error;
      confirmationRequired = !result.data.session;
    } else if (mode === 'recovery') {
      const result = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/auth/callback?next=/reset-password' });
      error = result.error;
    } else {
      const result = await supabase.auth.signInWithPassword({ email, password });
      error = result.error;
    }
    if (error) setMessage(error.message);
    else if (confirmationRequired) setMessage('Please check your email to confirm your account, then return to sign in.');
    else if (mode === 'recovery') setMessage('If an account exists for that email, a password-reset link has been sent. Open it on this device, then choose a new password.');
    else { setMessage('Welcome to your JGT Space.'); await refresh(); }
    setBusy(false);
  }

  async function signOut() { if (supabase) { await supabase.auth.signOut(); setUserEmail(null); setMembership(null); setProgress([]); } }

  if (!supabase) return <section className="member-panel"><h2>Account connection needed</h2><p>The Preview environment is missing its public Supabase URL or anon key. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to the Vercel Preview environment.</p></section>;
  if (loading) return <section className="member-panel"><p>Loading your JGT Space…</p></section>;

  if (!userEmail) return <section className="member-panel">
    <div className="member-form-wrap"><div className="eyebrow">Member access</div><h2>{mode === 'signin' ? 'Welcome back.' : mode === 'signup' ? 'Create your JGT account.' : 'Reset your password.'}</h2>
      <p className="sectionintro">{mode === 'recovery' ? 'Enter your account email and we will send you a secure password-reset link.' : 'Sign in to save your learning progress across devices. Creating an account is free; paid membership is managed separately.'}</p>
      <form className="member-form" onSubmit={submit}>
        {mode === 'signup' && <label>Your name<input value={displayName} onChange={e=>setDisplayName(e.target.value)} autoComplete="name" required /></label>}
        <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" required /></label>
        {mode !== 'recovery' && <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} minLength={8} required /></label>}
        <button className="button" disabled={busy}>{busy ? 'Please wait…' : mode === 'signin' ? 'Sign in' : mode === 'signup' ? 'Create account' : 'Send reset link'}</button>
      </form>
      {message && <p className="member-message" role="status">{message}</p>}
      {mode === 'signin' && <button type="button" className="textlink member-switch" onClick={()=>{setMode('recovery');setMessage('')}}>Forgot your password?</button>}<button type="button" className="textlink member-switch" onClick={()=>{setMode(mode === 'signin' ? 'signup' : 'signin');setMessage('')}}>{mode === 'signin' ? 'New to JGT? Create a free account' : 'Already have an account? Sign in'}</button>
    </div>
  </section>;

  const completed = progress.filter(p => p.status === 'completed' || (p.progress_percent ?? 0) >= 100).length;
  const overallPercent = Math.round((completed / 28) * 100);
  const tier = membership?.tier ?? 'free';
  const accessLabel = tier === 'free' ? 'Free account' : tier.charAt(0).toUpperCase()+tier.slice(1)+' membership';
  return <section className="member-panel">
    <div className="member-welcome"><div><div className="eyebrow">Your learning space</div><h2>Yoohoo! Welcome back.</h2><p>{userEmail}</p></div><button className="member-signout" onClick={signOut}>Sign out</button></div>
    <div className="member-stats"><div><strong>{completed} / 28</strong><span>Themes completed</span></div><div><strong>{overallPercent}%</strong><span>Programme completion</span></div><div><strong>{accessLabel}</strong><span>Current access</span></div></div><div className="member-progress-track" role="progressbar" aria-label="Overall programme completion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={overallPercent}><span style={{width:overallPercent+'%'}} /></div>
    {!membership && <div className="notice">You have a free JGT account. Premium quizzes and full learning pathways require an active membership. <Link href="/membership">Explore membership →</Link></div>}
    <section className="member-level-choice" aria-labelledby="member-level-heading">
      <div className="eyebrow">Choose your starting point</div>
      <h2 id="member-level-heading">Your Japanese. Your level.</h2>
      <p className="sectionintro">There are no compulsory prerequisites. Start with the level that suits your experience; you do not need to complete Beginner before choosing Intermediate or Advanced.</p>
      <div className="member-level-grid">
        {[
          { name: 'Beginner', focus: 'Build strong foundations', detail: 'Everyday expressions, essential grammar and confident first conversations.', key: 'beginner' },
          { name: 'Intermediate', focus: 'Develop natural fluency', detail: 'Broader grammar, more nuanced expression and richer cultural context.', key: 'intermediate' },
          { name: 'Advanced', focus: 'Explore language in depth', detail: 'Subtle meaning, sophisticated expression and deeper cultural interpretation.', key: 'advanced' },
        ].map((course) => {
          const canAccess = tier === 'complete' || tier === 'lifetime' || tier === course.key;
          return <article className="member-level-card" key={course.key}>
            <div className="eyebrow">{course.name} course</div>
            <h3>{course.focus}</h3>
            <p>{course.detail}</p>
            <span className="member-level-access">{canAccess ? 'Included in your membership' : tier === 'free' ? 'Membership required' : 'Available with its own level membership'}</span>
            <Link className="textlink" href={canAccess ? '/themes' : '/membership'}>{canAccess ? 'Explore the 28 themes' : 'View membership options'} →</Link>
          </article>;
        })}
      </div>
    </section>
    <div className="member-course-head"><div><div className="eyebrow">The 28-day journey</div><h2>Continue exploring Japan.</h2></div><Link className="textlink" href="/themes">All themes →</Link></div>
    <div className="member-course-grid">{siteData.themes.map(theme => {
      const record = progress.find(p => lessonDays[p.lesson_id] === theme.day);
      const done = record?.status === 'completed' || (record?.progress_percent ?? 0) >= 100;
      return <Link className="member-course-card" href={`/learn/${theme.day}`} key={theme.day}><small>DAY {String(theme.day).padStart(2,'0')} · {theme.category}</small><h3>{theme.title}</h3><p>{theme.japanese} · {theme.romanji}</p><span>{done ? 'Completed' : record ? (record.progress_percent ?? 0)+'% in progress' : 'Explore lesson'} →</span><div className="member-card-progress" aria-hidden="true"><span style={{width:(done?100:(record?.progress_percent??0))+'%'}} /></div></Link>;
    })}</div>
  </section>;
}
