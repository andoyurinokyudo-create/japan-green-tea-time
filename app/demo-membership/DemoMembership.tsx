'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { siteData } from '../../data/site';
import styles from './DemoMembership.module.css';

const plans = [
  { id: 'beginner', name: 'Beginner', price: '£20/month', levels: ['beginner'], description: 'All 28 themes at Beginner level.' },
  { id: 'intermediate', name: 'Intermediate', price: '£20/month', levels: ['intermediate'], description: 'All 28 themes at Intermediate level.' },
  { id: 'advanced', name: 'Advanced', price: '£20/month', levels: ['advanced'], description: 'All 28 themes at Advanced level.' },
  { id: 'complete', name: 'Complete', price: '£50/month', levels: ['beginner', 'intermediate', 'advanced'], description: 'All 28 themes across all three levels.' },
  { id: 'lifetime', name: 'Lifetime', price: '£300 once', levels: ['beginner', 'intermediate', 'advanced'], description: 'Permanent access to the complete library.' },
] as const;

type PlanId = typeof plans[number]['id'];
type Level = 'beginner' | 'intermediate' | 'advanced';

export default function DemoMembership() {
  const [planId, setPlanId] = useState<PlanId>('beginner');
  const [level, setLevel] = useState<Level>('beginner');
  const [completed, setCompleted] = useState<string[]>([]);
  const plan = plans.find((item) => item.id === planId)!;
  const allowedLevels = plan.levels as readonly Level[];
  const visibleLevel = allowedLevels.includes(level) ? level : allowedLevels[0];
  const progressKey = (day: number, selectedLevel: Level) => selectedLevel + ':' + day;
  const completedCount = useMemo(
    () => completed.filter((key) => allowedLevels.some((allowed) => key.startsWith(allowed + ':'))).length,
    [completed, allowedLevels]
  );
  const total = allowedLevels.length * siteData.themes.length;

  function choosePlan(id: PlanId) {
    const next = plans.find((item) => item.id === id)!;
    setPlanId(id);
    setLevel(next.levels[0] as Level);
    setCompleted([]);
  }

  function toggle(day: number) {
    const key = progressKey(day, visibleLevel);
    setCompleted((current) => current.includes(key) ? current.filter((item) => item !== key) : [...current, key]);
  }

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>Japan Green Tea Time <span>MEMBERSHIP DEMO</span></Link>
        <Link href="/membership" className={styles.back}>View membership page ↗</Link>
      </header>

      <main>
        <section className={styles.intro}>
          <p className={styles.eyebrow}>PRIVATE PREVIEW · SIMULATION ONLY</p>
          <h1>Explore the<br /><i>member experience.</i></h1>
          <p>Switch between membership plans to see which learning levels and themes each plan should unlock. Mark themes complete and try another plan.</p>
          <div className={styles.warning}>Demo only. Nothing is purchased, no account is changed, and no data is sent to Supabase. Your test progress exists only in this browser session and resets when you change plans or reload this page.</div>
        </section>

        <section className={styles.section}>
          <p className={styles.eyebrow}>01 · SELECT A PLAN</p>
          <h2>Choose a membership to simulate.</h2>
          <div className={styles.plans}>
            {plans.map((item) => (
              <button key={item.id} type="button" onClick={() => choosePlan(item.id)} className={planId === item.id ? styles.planActive : styles.plan}>
                <span className={styles.planName}>{item.name}</span>
                <strong>{item.price}</strong>
                <small>{item.description}</small>
                <span className={styles.planStatus}>{planId === item.id ? 'Selected ✓' : 'Select plan'}</span>
              </button>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <p className={styles.eyebrow}>02 · CHECK ACCESS</p>
          <div className={styles.accessHead}>
            <div><h2>{plan.name} access</h2><p>{plan.description}</p></div>
            <div className={styles.counter}><strong>{completedCount}/{total}</strong><span>themes completed</span></div>
          </div>
          <div className={styles.progressTrack}><div className={styles.progressFill} style={{ width: (total ? completedCount / total * 100 : 0) + '%' }} /></div>
          <div className={styles.levels} aria-label="Learning level">
            {(['beginner', 'intermediate', 'advanced'] as Level[]).map((item) => {
              const unlocked = allowedLevels.includes(item);
              return <button key={item} type="button" disabled={!unlocked} onClick={() => setLevel(item)} className={visibleLevel === item ? styles.levelActive : styles.level}>
                {item.charAt(0).toUpperCase() + item.slice(1)} {unlocked ? '· Unlocked' : '· Locked'}
              </button>;
            })}
          </div>
          <p className={styles.accessNote}>{allowedLevels.length === 3 ? 'This plan should unlock all three learning levels.' : 'This plan should unlock only the selected learning level. The other two levels remain locked.'}</p>
        </section>

        <section className={styles.section}>
          <p className={styles.eyebrow}>03 · TEST THE 28 THEMES</p>
          <h2>{visibleLevel.charAt(0).toUpperCase() + visibleLevel.slice(1)} pathway</h2>
          <p className={styles.subcopy}>Use the buttons to simulate saving lesson progress. This does not write to your member account.</p>
          <div className={styles.themes}>
            {siteData.themes.map((theme) => {
              const isDone = completed.includes(progressKey(theme.day, visibleLevel));
              return <article key={theme.day} className={styles.theme}>
                <span className={styles.day}>DAY {String(theme.day).padStart(2, '0')} / 28</span>
                <h3>{theme.title}</h3>
                <p>{theme.romanji} · {theme.japanese}</p>
                <small>{theme.category}</small>
                <button type="button" onClick={() => toggle(theme.day)} className={isDone ? styles.done : styles.mark}>
                  {isDone ? '✓ Completed · Undo' : 'Mark as completed'}
                </button>
              </article>;
            })}
          </div>
        </section>

        <section className={styles.footerNote}>
          <strong>What this demo verifies</strong>
          <ul>
            <li>Beginner, Intermediate and Advanced each unlock one level across all 28 themes.</li>
            <li>Complete and Lifetime unlock all three levels across all 28 themes.</li>
            <li>Progress can be marked complete and undone inside the demo.</li>
            <li>Changing plans resets simulated progress so each plan can be tested independently.</li>
          </ul>
          <p><b>Not tested here:</b> real sign-up, payment verification, Stripe webhooks, server-side entitlement enforcement or permanent account progress. Those require a safely isolated backend or test accounts.</p>
        </section>
      </main>
      <footer className={styles.bottom}>Japan Green Tea Time · Demo environment · No payment functionality</footer>
    </div>
  );
}
