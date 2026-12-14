import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Layout, PageHead } from '../../components/Site';
import { createClient } from '../../lib/supabase/server';
import { siteData } from '../../data/site';
import { toggleLessonProgress } from '../actions/learning';

const levels = ['beginner', 'intermediate', 'advanced'] as const;
type Level = typeof levels[number];

export default async function LearnPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?message=Sign%20in%20to%20access%20your%20member%20learning%20area.');

  const { data: profile } = await supabase
    .from('profiles')
    .select('membership_plan, membership_status')
    .eq('id', user.id)
    .maybeSingle();

  const active = profile?.membership_status === 'active';
  const plan = profile?.membership_plan;
  const {data:pilot}=!active?await supabase.from('jgt_pilot_entitlements').select('ends_at').eq('user_id',user.id).is('revoked_at',null).lte('starts_at',new Date().toISOString()).gt('ends_at',new Date().toISOString()).maybeSingle():{data:null};

  if (!active && pilot) {
    return <Layout><main className="member-page">
      <PageHead eyebrow="Founding Students · Your pilot" title="Your JGT pilot lessons." description="Your complimentary access includes the selected interactive pilot lessons. More of the 28-day learning engine will be released as it is tested." />
      <section className="member-panel">
        <span className="member-kicker">30-DAY FOUNDING STUDENT ACCESS</span>
        <h2>Day 1 · Tabemono — Food</h2>
        <p>Explore the first interactive lesson at Beginner, Intermediate or Advanced level. Your access ends automatically on {new Date(pilot.ends_at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}. No payment is taken.</p>
        <p><Link className="member-submit member-link-button" href="/learn/1">Open Day 1 lesson</Link></p>
        <p><Link className="member-inline-link" href="/pilot/feedback">Share feedback with JGT →</Link></p>
      </section>
    </main></Layout>;
  }

  if (!active) {
    return <Layout><main className="member-page">
      <PageHead eyebrow="JGT member learning" title="Your lessons are waiting." description="Your account is signed in, but an active membership is needed to unlock the complete member learning area." />
      <section className="member-panel">
        <h2>Choose your learning path</h2>
        <p>Beginner, Intermediate and Advanced memberships each include all 28 themes at that level. Complete includes all three levels. Lifetime provides permanent access to the complete JGT library.</p>
        <Link className="member-submit member-link-button" href="/membership">Explore memberships</Link>
      </section>
    </main></Layout>;
  }

  const allowedLevels: Level[] = plan === 'complete' || plan === 'lifetime'
    ? [...levels]
    : plan && levels.includes(plan as Level)
      ? [plan as Level]
      : [];

  const { data: progress } = await supabase
    .from('lesson_progress')
    .select('theme_day, learning_level, completed')
    .eq('user_id', user.id);

  const completed = new Set((progress || [])
    .filter((item) => item.completed && allowedLevels.includes(item.learning_level as Level))
    .map((item) => `${item.learning_level}:${item.theme_day}`));
  const total = allowedLevels.length * siteData.themes.length;
  const finished = completed.size;

  return <Layout><main className="member-page">
    <PageHead eyebrow="JGT member learning" title="Your 28-theme journey." description="Keep track of your learning as you explore the original Japan Green Tea Time themes." />
    {params.error && <p className="member-alert" role="alert">{params.error}</p>}
    <section className="member-panel dashboard-learning">
      <span className="member-kicker">YOUR LEARNING PROGRESS</span>
      <h2>{finished} of {total} themes completed</h2>
      <p>{plan === 'lifetime' ? 'Lifetime' : plan ? plan.charAt(0).toUpperCase() + plan.slice(1) : 'Member'} access · {allowedLevels.length} learning level{allowedLevels.length === 1 ? '' : 's'} · 28 original themes.</p>
      <progress aria-label="Learning progress" value={Math.min(finished, total)} max={total || 1} style={{ width: "100%", height: "8px", accentColor: "var(--green)" }} />
    </section>

    {allowedLevels.length === 0 && <section className="member-panel"><h2>Membership access needs attention</h2><p>Your account is active, but the learning level could not be matched to a current JGT plan. Please contact JGT support.</p></section>}

    {allowedLevels.map((level) => {
      const levelFinished = siteData.themes.filter((theme) => completed.has(`${level}:${theme.day}`)).length;
      return <section className="section" key={level}>
        <div className="eyebrow">{level} learning · {levelFinished}/28 completed</div>
        <h2>{level.charAt(0).toUpperCase() + level.slice(1)} pathway</h2>
        <div className="dashboard-grid">
          {siteData.themes.map((theme) => {
            const isComplete = completed.has(`${level}:${theme.day}`);
            return <article className="member-panel dashboard-card" key={theme.day}>
              <span className="member-kicker">DAY {theme.day} / 28</span>
              <h3>{theme.title}</h3>
              <p>{theme.romanji} · {theme.japanese}</p>
              <p>{theme.action_jp} · {theme.action_romaji}</p>
              <p><Link className="member-inline-link" href={theme.day === 1 ? `/learn/1?level=${level}` : `/episodes/${theme.day}`}>{theme.day === 1 ? "Open Day 1 member lesson" : "Open theme overview"}</Link></p>
              <form action={toggleLessonProgress}>
                <input type="hidden" name="theme_day" value={theme.day} />
                <input type="hidden" name="learning_level" value={level} />
                <input type="hidden" name="completed" value={isComplete ? 'false' : 'true'} />
                <button className="member-text-button" type="submit">{isComplete ? '✓ Completed · Undo' : 'Mark as completed'}</button>
              </form>
            </article>;
          })}
        </div>
      </section>;
    })}
    <p className="pricing-footnote">Your progress is saved to your JGT account. The existing theme pages remain available. New structured lesson drafts are kept in a separate private review area and are not included in member lessons until reviewed and approved.</p>
    <p><Link className="member-inline-link" href="/dashboard">Back to your dashboard</Link></p>
  </main></Layout>;
}
