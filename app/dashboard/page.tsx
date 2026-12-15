import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Layout, PageHead } from '../../components/Site';
import { createClient } from '../../lib/supabase/server';
import { siteData } from '../../data/site';
import { signOut } from '../actions/auth';

type Profile = {
  membership_plan: string | null;
  selected_plan: string | null;
  membership_status: string | null;
};
type ProgressItem = {
  theme_day: number;
  learning_level: string;
  completed: boolean;
};

const levels = ['beginner', 'intermediate', 'advanced'] as const;

function titleCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?message=Please%20sign%20in%20to%20view%20your%20dashboard.');

  const { data } = await supabase
    .from('profiles')
    .select('membership_plan, selected_plan, membership_status')
    .eq('id', user.id)
    .maybeSingle();

  const profile = data as Profile | null;
  const active = profile?.membership_status === 'active';
  const plan = profile?.membership_plan;
  const selectedPlan = profile?.selected_plan;
  const {data:pilot}=!active?await supabase.from('jgt_pilot_entitlements').select('ends_at,allowed_levels').eq('user_id',user.id).is('revoked_at',null).lte('starts_at',new Date().toISOString()).gt('ends_at',new Date().toISOString()).maybeSingle():{data:null};
  const pilotActive=Boolean(pilot);
  const allowedLevels = active
    ? plan === 'complete' || plan === 'lifetime'
      ? [...levels]
      : plan && levels.includes(plan as typeof levels[number])
        ? [plan as typeof levels[number]]
        : []
    : pilotActive ? (pilot!.allowed_levels as string[]).filter((level):level is typeof levels[number]=>levels.includes(level as typeof levels[number])) : [];

  let completed = 0;
  let recentQuiz: {score:number|null;attempted_at:string;activity_key:string}|null=null;
  let vocabularyCount=0;
  const total = allowedLevels.length * (pilotActive ? 1 : siteData.themes.length);

  if ((active || pilotActive) && allowedLevels.length > 0) {
    const { data: progressData } = await supabase
      .from('lesson_progress')
      .select('theme_day, learning_level, completed')
      .eq('user_id', user.id);
    const progress = (progressData || []) as ProgressItem[];
    completed = new Set(
      progress
        .filter((item) => item.completed && (!pilotActive || item.theme_day===1) && allowedLevels.includes(item.learning_level as typeof levels[number]))
        .map((item) => `${item.learning_level}:${item.theme_day}`)
    ).size;
    const [{data:quizRows},{count:vocabTotal}]=await Promise.all([
      supabase.from('jgt_activity_attempts').select('score,attempted_at,activity_key').eq('user_id',user.id).order('attempted_at',{ascending:false}).limit(1),
      supabase.from('jgt_vocabulary_items').select('id',{count:'exact',head:true}).eq('user_id',user.id)
    ]);
    recentQuiz=quizRows?.[0]||null;
    vocabularyCount=vocabTotal||0;
  }

  const membershipLabel = active
    ? plan === 'lifetime' ? 'Lifetime membership' : `${titleCase(plan || 'JGT')} membership`
    : pilotActive ? 'Founding Student · 30-day pilot' : 'No active membership yet';

  return (
    <Layout>
      <main className="member-page">
        <PageHead
          eyebrow="Your JGT space"
          title="Your learning dashboard."
          description="Your personal home for Japan Green Tea Time membership, Japanese learning and progress."
        />
        {params.welcome && (
          <p className="member-success" role="status">
            Your account is ready. Welcome to Japan Green Tea Time!
          </p>
        )}

        <section className="dashboard-grid">
          <article className="member-panel dashboard-card">
            <span className="member-kicker">YOUR ACCOUNT</span>
            <h2>Welcome back.</h2>
            <p>{user.email}</p>
            <form action={signOut}>
              <button className="member-text-button" type="submit">Sign out</button>
            </form>
          </article>

          <article className="member-panel dashboard-card">
            <span className="member-kicker">YOUR MEMBERSHIP</span>
            <h2>{membershipLabel}</h2>
            {active || pilotActive ? (
              <>
                <p>
                  {pilotActive ? `Your complimentary Founding Student access is active until ${new Date(pilot!.ends_at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}. It ends automatically; no payment is taken.` : plan === 'lifetime' ? 'Your one-time Lifetime membership is active, with permanent access to all three learning levels.' : 'Your membership is active. Your included learning pathway is ready.'}
                </p>
                <p className="member-plan-detail">
                  {allowedLevels.length === 3 ? (pilotActive?'Beginner, Intermediate and Advanced · selected pilot lessons':'Beginner, Intermediate and Advanced · all 28 themes') : allowedLevels.length === 1 ? `${titleCase(allowedLevels[0])} · all 28 themes` : 'Please contact JGT support to review your membership access.'}
                </p>
              </>
            ) : (
              <>
                <p>
                  {selectedPlan
                    ? `Your selected plan is ${titleCase(selectedPlan)}. It is saved as a preference only and does not grant paid access.`
                    : 'Your account is ready. Once a membership is purchased and verified, your learning access will appear here.'}
                </p>
                <p className="member-plan-detail">No payment has been taken and no subscription is active.</p>
              </>
            )}
            <Link className="member-inline-link" href="/membership">
              {active ? 'View membership details' : pilotActive ? 'Explore future membership options' : 'Explore membership plans'}
            </Link>
          </article>
        </section>

        {(active||pilotActive)&&<section className="dashboard-grid"><article className="member-panel dashboard-card"><span className="member-kicker">YOUR VOCABULARY</span><h2>{vocabularyCount} saved words</h2><p>Your personal vocabulary list grows as you save expressions from lessons.</p><Link className="member-inline-link" href="/vocabulary">Open vocabulary notebook →</Link></article><article className="member-panel dashboard-card"><span className="member-kicker">LATEST QUIZ</span><h2>{recentQuiz?`${Math.round(recentQuiz.score||0)}%`:'Not attempted yet'}</h2><p>{recentQuiz?`Latest activity: ${recentQuiz.activity_key.replaceAll('-',' ')} · ${new Date(recentQuiz.attempted_at).toLocaleDateString('en-GB')}`:'Complete the Day 1 quiz to begin building your learning record.'}</p></article></section>}

        <section className="member-panel dashboard-learning">
          <span className="member-kicker">THE 28-THEME JOURNEY</span>
          {(active || pilotActive) && total > 0 ? (
            <>
              <h2>{completed} of {total} themes completed.</h2>
              <p>
                                  {pilotActive ? 'Your Founding Student pilot includes the selected pilot lessons at Beginner, Intermediate and Advanced levels. The full 28-lesson interactive programme is still being developed.' : allowedLevels.length === 3 ? 'Your Complete or Lifetime membership includes all three learning levels across the original 28 themes.' : `Your ${titleCase(allowedLevels[0])} membership includes all 28 themes at this learning level.`}
              </p>
              <progress
                aria-label="Learning progress"
                value={Math.min(completed, total)}
                max={total}
                style={{ width: '100%', height: '8px', accentColor: 'var(--green)' }}
              />
              <p><Link className="member-submit member-link-button" href="/learn/1">Continue learning</Link> {pilotActive&&<Link className="member-inline-link" href="/pilot/feedback">Share pilot feedback</Link>}</p>
            </>
          ) : active || pilotActive ? (
            <>
              <h2>Your membership needs a quick review.</h2>
              <p>Your account is active, but its learning level could not be matched to a current JGT plan. Please contact JGT support before continuing.</p>
            </>
          ) : (
            <>
              <h2>Your Japanese journey starts here.</h2>
              <p>Explore the original 28 themes while you decide which learning pathway is right for you. Paid lessons unlock only after membership payment is verified.</p>
              <Link className="member-submit member-link-button" href="/themes">Explore the 28 themes</Link>
              <p><Link className="member-inline-link" href="/sample/food">Try the free lesson sample →</Link></p>
            </>
          )}
        </section>
        {user.app_metadata?.role === "jgt_admin" && <section className="member-panel dashboard-learning"><span className="member-kicker">JGT ADMINISTRATION</span><h2>Creator Studio.</h2><p>Review the original 28-theme lesson catalogue and its linked media resources.</p><Link className="member-inline-link" href="/creator-studio">Open Creator Studio →</Link></section>}
      </main>
    </Layout>
  );
}
