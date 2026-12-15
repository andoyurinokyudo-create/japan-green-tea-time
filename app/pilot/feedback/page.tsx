import { redirect } from 'next/navigation';
import { Layout, PageHead } from '../../../components/Site';
import { getJgtLearningAccess } from '../../../lib/jgt/access';
import { submitPilotFeedback } from '../../actions/pilot-feedback';
import '../pilot.css';

export default async function PilotFeedbackPage({searchParams}:{searchParams:Promise<{error?:string;sent?:string}>}) {
  const params=await searchParams;
  const access=await getJgtLearningAccess('beginner');
  if(!access.user) redirect('/login?message=Please%20sign%20in%20to%20share%20pilot%20feedback.');
  if(access.accessType!=='pilot'||!access.allowed) redirect('/dashboard');
  return <Layout><main className="member-page pilot-page">
    <PageHead eyebrow="Founding Students · Your voice matters" title="Help us make JGT better." description="Your honest feedback helps us improve the learning experience. It is separate from any decision to purchase a membership." />
    <section className="member-panel pilot-form-panel">
      {params.error&&<p className="member-alert" role="alert">{params.error}</p>}
      {params.sent&&<p className="member-success" role="status">Thank you. Your feedback has been saved and will help shape the next version of JGT.</p>}
      {!params.sent&&<form action={submitPilotFeedback} className="member-form">
        <label>Feedback stage<select name="feedback_type" defaultValue="lesson"><option value="first_impressions">First impressions · Day 0</option><option value="day_7">First-week check-in · Day 7</option><option value="day_21">Progress check-in · Day 21</option><option value="day_30">Final review · Day 30</option><option value="lesson">After a lesson</option></select></label>
        <label>Lesson day (optional)<input type="number" name="theme_day" min="1" max="28" placeholder="e.g. 1" /></label>
        <label>How valuable was your experience? (1–5)<select name="rating" required defaultValue=""><option value="" disabled>Choose a rating</option><option value="1">1 · Not valuable yet</option><option value="2">2 · A little valuable</option><option value="3">3 · Moderately valuable</option><option value="4">4 · Very valuable</option><option value="5">5 · Extremely valuable</option></select></label>
        <label>What was most valuable? (required)<textarea name="most_valuable" rows={3} maxLength={1200} required /></label>
        <label>What felt difficult or unclear? (optional)<textarea name="difficult" rows={3} maxLength={1200} /></label>
        <label>What would you improve? (optional)<textarea name="improvement" rows={3} maxLength={1200} /></label>
        <fieldset className="pilot-survey"><legend>Would you consider paying for JGT after the pilot?</legend><label><input type="checkbox" name="willingness_level" value="yes" /> £20/month for one learning level</label><label><input type="checkbox" name="willingness_complete" value="yes" /> £50/month for all three levels</label><p className="pilot-small">This is research only. No payment is requested and this does not start a subscription.</p></fieldset>
        <button className="member-submit" type="submit">Send my feedback</button>
      </form>}
      <p className="pilot-small">Your feedback is used to improve JGT. We will not treat survey interest as a purchase commitment.</p>
    </section>
  </main></Layout>;
}
