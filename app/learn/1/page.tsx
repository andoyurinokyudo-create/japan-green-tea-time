import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Layout, PageHead } from '../../../components/Site';
import { createClient } from '../../../lib/supabase/server';
import { toggleLessonProgress } from '../../actions/learning';
import DayOneLesson from './DayOneLesson';
import './day-one.css';

const levels = ['beginner','intermediate','advanced'] as const;
type Level = typeof levels[number];

export default async function DayOnePage({searchParams}:{searchParams:Promise<{level?:string}>}) {
  const params=await searchParams;
  const requested=(params.level||'beginner').toLowerCase() as Level;
  if(!levels.includes(requested)) redirect('/learn/1?level=beginner');
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user) redirect('/login?message=Sign%20in%20to%20access%20your%20member%20lesson.');
  const {data:profile}=await supabase.from('profiles').select('membership_plan,membership_status').eq('id',user.id).maybeSingle();
  if(profile?.membership_status!=='active') redirect('/membership');
  const plan=profile.membership_plan;
  const allowed:Level[]=plan==='complete'||plan==='lifetime'?[...levels]:plan&&levels.includes(plan as Level)?[plan as Level]:[];
  if(!allowed.includes(requested)) redirect('/learn?error=This%20learning%20level%20is%20not%20included%20in%20your%20membership.');
  const {data:progress}=await supabase.from('lesson_progress').select('completed').eq('user_id',user.id).eq('theme_day',1).eq('learning_level',requested).maybeSingle();
  return <Layout><main className="member-page dayone-page">
    <PageHead eyebrow="Your JGT member lesson · Day 1 of 28" title="Tabemono — Food." description="Discover Japanese food through language, listening, culture and real-life restaurant situations." />
    <nav className="dayone-levels" aria-label="Learning level">{allowed.map(level=><Link key={level} className={level===requested?'selected':''} href={'/learn/1?level='+level}>{level}</Link>)}</nav>
    <DayOneLesson level={requested}/>
    <section className="dayone-complete"><div><span className="eyebrow">YOUR PROGRESS</span><h2>{progress?.completed?'Day 1 completed':'Ready to complete Day 1?'}</h2><p>When you finish the lesson, save your progress to your JGT account.</p></div>
      <form action={toggleLessonProgress}><input type="hidden" name="theme_day" value="1"/><input type="hidden" name="learning_level" value={requested}/><input type="hidden" name="completed" value={progress?.completed?'false':'true'}/><button type="submit">{progress?.completed?'Undo completion':'Mark Day 1 complete'}</button></form>
    </section>
    <p className="dayone-back"><Link href="/learn">← Back to your 28-theme learning area</Link></p>
  </main></Layout>;
}
