import { redirect } from 'next/navigation';
import { Layout, PageHead } from '../../../components/Site';
import { createClient } from '../../../lib/supabase/server';
import { assignPilotPlace, revokePilotPlace, deletePilotApplication } from '../../actions/pilot-admin';
import '../pilot.css';

export default async function PilotAdminPage({searchParams}:{searchParams:Promise<{error?:string;assigned?:string;revoked?:string;deleted?:string}>}) {
  const params=await searchParams;
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user||user.app_metadata?.role!=='jgt_admin') redirect('/login?message=Administrator%20access%20is%20required.');
  const [{data:applications}, {data:entitlements}, {count:quizSubmissions}, {count:feedbackCount}, {data:feedback}, {count:lessonOpens}, {data:lessonVisits}] = await Promise.all([
    supabase.from('jgt_pilot_applications').select('id,name,email,level,status,created_at').order('created_at',{ascending:true}),
    supabase.from('jgt_pilot_entitlements').select('id,user_id,cohort_wave,starts_at,ends_at,revoked_at').order('created_at',{ascending:false}),
    supabase.from('jgt_learning_events').select('id',{count:'exact',head:true}).eq('event_type','quiz_submitted'),
    supabase.from('jgt_pilot_feedback').select('id',{count:'exact',head:true}),
    supabase.from('jgt_pilot_feedback').select('id,theme_day,feedback_type,rating,most_valuable,difficult,improvement,willingness_level,willingness_complete,created_at').order('created_at',{ascending:false}).limit(30)
    ,supabase.from('jgt_learning_events').select('id',{count:'exact',head:true}).eq('event_type','lesson_opened')
    ,supabase.from('jgt_learning_events').select('user_id').eq('event_type','lesson_opened').limit(5000)
  ]);
  const waveCounts=[1,2,3].map(wave=>(entitlements||[]).filter(e=>e.cohort_wave===wave&&!e.revoked_at&&new Date(e.ends_at)>new Date()).length);
  const visitCounts=new Map<string,number>();
  for(const visit of lessonVisits||[]) visitCounts.set(visit.user_id,(visitCounts.get(visit.user_id)||0)+1);
  const repeatLearners=[...visitCounts.values()].filter(count=>count>1).length;
  return <Layout><main className="member-page pilot-page">
    <PageHead eyebrow="JGT · Private administration" title="Founding Students." description="Review applications and allocate or revoke 30-day pilot access. This page is restricted to JGT administrators." />
    {params.error&&<p className="member-alert" role="alert">{params.error}</p>}
    {params.assigned&&<p className="member-success" role="status">Pilot access assigned.</p>}
    {params.revoked&&<p className="member-success" role="status">Pilot access revoked.</p>}{params.deleted&&<p className="member-success" role="status">Application record deleted.</p>}
    <section className="pilot-admin-metrics"><article><strong>{applications?.length||0}</strong><span>Applications</span></article><article><strong>{lessonOpens||0}</strong><span>Lesson visits</span></article><article><strong>{repeatLearners}</strong><span>Returning learners</span></article><article><strong>{quizSubmissions||0}</strong><span>Server-graded quiz submissions</span></article><article><strong>{feedbackCount||0}</strong><span>Feedback responses</span></article></section>
    <section className="member-panel"><h2>Wave capacity</h2><div className="pilot-admin-waves">{waveCounts.map((count,index)=><div key={index}><strong>{count}/{[20,30,50][index]}</strong><span>Wave {index+1}</span></div>)}</div></section>
    <section className="member-panel">
      <h2>Applications · {applications?.length||0}</h2>
      <p className="pilot-small">Assign access only after the applicant has created and confirmed a JGT account. Each allocation runs for 30 days from the time it is assigned.</p>
      <div className="pilot-admin-list">{(applications||[]).map(app=><article key={app.id}><div><strong>{app.name}</strong><span>{app.email} · {app.level} · {app.status}</span><small>{new Date(app.created_at).toLocaleDateString('en-GB')}</small></div><div className="pilot-admin-actions">{app.status==='applied'?<form action={assignPilotPlace}><input type="hidden" name="application_id" value={app.id}/><select name="wave" defaultValue="1" aria-label={'Wave for '+app.name}><option value="1">Wave 1 · 20</option><option value="2">Wave 2 · 30</option><option value="3">Wave 3 · 50</option></select><button className="member-submit" type="submit">Grant 30 days</button></form>:<span className="pilot-small">Processed</span>}<form action={deletePilotApplication}><input type="hidden" name="application_id" value={app.id}/><button type="submit" className="member-text-button">Delete record</button></form></div></article>)}</div>
    </section>
<section className="member-panel"><h2>Recent student feedback</h2>{!feedback?.length?<p>No feedback has been submitted yet.</p>:<div className="pilot-feedback-list">{feedback.map(item=><article key={item.id}><div className="pilot-feedback-meta"><strong>{item.rating}/5 · {item.feedback_type.replaceAll("_"," ")}</strong><span>{item.theme_day?"Day "+item.theme_day+" · ":""}{new Date(item.created_at).toLocaleDateString("en-GB")}</span></div><p><strong>Valuable:</strong> {item.most_valuable}</p>{item.difficult&&<p><strong>Difficult:</strong> {item.difficult}</p>}{item.improvement&&<p><strong>Improve:</strong> {item.improvement}</p>}<p className="pilot-small">£20 level: {item.willingness_level?"Interested":"Not selected"} · £50 Complete: {item.willingness_complete?"Interested":"Not selected"}</p></article>)}</div>}</section>
    <section className="member-panel">
      <h2>Current pilot access · {entitlements?.filter(e=>!e.revoked_at&&new Date(e.ends_at)>new Date()).length||0} active</h2>
      <div className="pilot-admin-list">{(entitlements||[]).map(e=><article key={e.id}><div><strong>Wave {e.cohort_wave}</strong><span>Starts {new Date(e.starts_at).toLocaleDateString('en-GB')} · Ends {new Date(e.ends_at).toLocaleDateString('en-GB')}</span><small>{e.revoked_at?'Revoked':new Date(e.ends_at)<new Date()?'Expired':'Active or scheduled'}</small></div>{!e.revoked_at&&new Date(e.ends_at)>new Date()&&<form action={revokePilotPlace}><input type="hidden" name="entitlement_id" value={e.id}/><button type="submit" className="member-text-button">Revoke access</button></form>}</article>)}</div>
    </section>
  </main></Layout>;
}
