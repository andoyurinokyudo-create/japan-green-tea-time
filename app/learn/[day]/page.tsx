import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Layout, PageHead } from '../../../components/Site';
import { getJgtLearningAccess } from '../../../lib/jgt/access';
import { toggleLessonProgress } from '../../actions/learning';
import { getTheme, getThemeLesson, type PublicThemeLesson } from '../../../data/interactive-lessons';
import InteractiveThemeLesson from './InteractiveThemeLesson';
import '../1/dayone.css';

const levels = ['beginner','intermediate','advanced'] as const;
type Level = typeof levels[number];

export default async function InteractiveThemePage({params,searchParams}:{params:Promise<{day:string}>;searchParams:Promise<{level?:string;error?:string;draft?:string}>}) {
  const {day:rawDay}=await params;
  const day=Number(rawDay);
  if(!Number.isInteger(day)||day<2||day>28) notFound();
  const theme=getTheme(day);
  const lesson=getThemeLesson(day);
  if(!theme||!lesson) notFound();
  // Keep answer keys on the server. The client receives questions, choices and explanations only.
  const publicLesson:PublicThemeLesson={
    ...lesson,
    questions:Object.fromEntries(levels.map(level=>[level,lesson.questions[level].map(({answer,...question})=>question)])) as PublicThemeLesson['questions']
  };
  const query=await searchParams;
  const requested=(query.level||'beginner').toLowerCase() as Level;
  if(!levels.includes(requested)) redirect('/learn/'+day+'?level=beginner');
  const access=await getJgtLearningAccess(requested);
  if(!access.user) redirect('/login?message=Sign%20in%20to%20access%20your%20member%20lesson.');
  if(!access.allowed) redirect('/membership?message=This%20learning%20level%20is%20not%20included%20in%20your%20access.');
  const allowed:Level[]=access.accessType==='pilot'?[...levels]:[requested];
  await access.supabase.rpc('jgt_record_lesson_open',{p_theme_day:day,p_level:requested});
  const [{data:progress},{data:draft}]=await Promise.all([
    access.supabase.from('lesson_progress').select('completed').eq('user_id',access.user.id).eq('theme_day',day).eq('learning_level',requested).maybeSingle(),
    access.supabase.from('jgt_writing_drafts').select('draft_text').eq('user_id',access.user.id).eq('theme_day',day).eq('learning_level',requested).maybeSingle()
  ]);
  return <Layout><main className="member-page dayone-page">
    <PageHead eyebrow={access.accessType==='pilot'?'Founding Students · Day '+day+' of 28':'Your JGT member lesson · Day '+day+' of 28'} title={theme.romanji+' — '+theme.title+'.'} description="Explore the original JGT theme through Japanese language, listening, culture and practical activities." />
    {query.error&&<p className="member-alert" role="alert">{query.error}</p>}
    {query.draft==='saved'&&<p className="member-success" role="status">Your writing draft has been saved to your JGT account and will be available when you sign in on another device.</p>}
    <nav className="dayone-levels" aria-label="Learning level">{allowed.map(level=><Link key={level} className={level===requested?'selected':''} href={'/learn/'+day+'?level='+level}>{level}</Link>)}</nav>
    <InteractiveThemeLesson lesson={publicLesson} level={requested} initialWritingDraft={draft?.draft_text||''}/>
    <section className="dayone-complete"><div><span className="eyebrow">YOUR PROGRESS</span><h2>{progress?.completed?'Day '+day+' completed':'Ready to complete Day '+day+'?'}</h2><p>Mark the lesson complete when you have finished the activities. Your written draft and practice quiz score are not submitted.</p></div>
      <form action={toggleLessonProgress}><input type="hidden" name="theme_day" value={String(day)}/><input type="hidden" name="learning_level" value={requested}/><input type="hidden" name="completed" value={progress?.completed?'false':'true'}/><button type="submit">{progress?.completed?'Undo completion':'Mark Day '+day+' complete'}</button></form>
    </section>
    <p className="dayone-back"><Link href="/learn">← Back to your 28-theme learning area</Link></p>
  </main></Layout>;
}
