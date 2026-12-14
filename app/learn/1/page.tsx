import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Layout, PageHead } from '../../../components/Site';
import { getJgtLearningAccess } from '../../../lib/jgt/access';
import { toggleLessonProgress } from '../../actions/learning';
import DayOneLesson from './DayOneLesson';
import './dayone.css';

const levels = ['beginner','intermediate','advanced'] as const;
type Level = typeof levels[number];

export default async function DayOnePage({searchParams}:{searchParams:Promise<{level?:string}>}) {
  const params=await searchParams;
  const requested=(params.level||'beginner').toLowerCase() as Level;
  if(!levels.includes(requested)) redirect('/learn/1?level=beginner');
  const access=await getJgtLearningAccess(requested);
  if(!access.user) redirect('/login?message=Sign%20in%20to%20access%20your%20member%20lesson.');
  if(!access.allowed) redirect('/membership?message=This%20learning%20level%20is%20not%20included%20in%20your%20access.');
  const allowed:Level[]=access.accessType==='pilot'?[...levels]:[requested];
  if(access.accessType==='pilot') await access.supabase.from('jgt_learning_events').insert({user_id:access.user.id,theme_day:1,event_type:'lesson_opened',event_data:{learning_level:requested}});
  const {data:progress}=await access.supabase.from('lesson_progress').select('completed').eq('user_id',access.user.id).eq('theme_day',1).eq('learning_level',requested).maybeSingle();
  return <Layout><main className="member-page dayone-page">
    <PageHead eyebrow={access.accessType === "pilot" ? "Founding Students · Day 1 of 28" : "Your JGT member lesson · Day 1 of 28"} title="Tabemono — Food." description="Discover Japanese food through language, listening, culture and real-life restaurant situations." />
    <nav className="dayone-levels" aria-label="Learning level">{allowed.map(level=><Link key={level} className={level===requested?'selected':''} href={'/learn/1?level='+level}>{level}</Link>)}</nav>
    <DayOneLesson level={requested}/>{access.accessType === "pilot" && <p className="dayone-trial-note">Founding Student access · complimentary until {new Date(access.endsAt!).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}. No automatic charge.</p>}
    <section className="dayone-complete"><div><span className="eyebrow">YOUR PROGRESS</span><h2>{progress?.completed?'Day 1 completed':'Ready to complete Day 1?'}</h2><p>When you finish the lesson, save your progress to your JGT account.</p></div>
      <form action={toggleLessonProgress}><input type="hidden" name="theme_day" value="1"/><input type="hidden" name="learning_level" value={requested}/><input type="hidden" name="completed" value={progress?.completed?'false':'true'}/><button type="submit">{progress?.completed?'Undo completion':'Mark Day 1 complete'}</button></form>
    </section>
    <p className="dayone-back"><Link href="/learn">← Back to your 28-theme learning area</Link></p>
  </main></Layout>;
}
