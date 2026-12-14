import Link from 'next/link';
import { Layout, PageHead } from '../../../components/Site';
import { submitPilotApplication } from '../../actions/pilot';
import '../pilot.css';

export default async function PilotApplyPage({searchParams}:{searchParams:Promise<{error?:string;sent?:string}>}) {
  const params=await searchParams;
  const applicationsOpen=process.env.JGT_PILOT_APPLICATIONS_OPEN==='true';
  return <Layout><main className="member-page pilot-page">
    <PageHead eyebrow="Founding Students · Application" title="Tell us a little about your Japanese journey." description="Applying is free and does not create a paid subscription. Selected applicants will receive the pilot details and an invitation to create an account." />
    <section className="member-panel pilot-form-panel">
      {params.error&&<p className="member-alert" role="alert">{params.error}</p>}
      {params.sent&&<div className="member-success" role="status"><strong>Thank you for your interest.</strong><p>Your application has been received. If selected for an invitation wave, JGT will contact you with the pilot details.</p></div>}
      {!params.sent&&!applicationsOpen&&<div className="notice"><strong>Applications are not open yet.</strong> This is a preview of the Founding Students application. JGT is completing privacy and account-access checks before accepting real applications.</div>}
      {!params.sent&&applicationsOpen&&<form action={submitPilotApplication} className="member-form">
        <label>Your name<input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <label>Current Japanese level<select name="level" required defaultValue=""><option value="" disabled>Select your level</option><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option><option value="unsure">Not sure yet</option></select></label>
        <label>What interests you about Japan Green Tea Time?<textarea name="interest" rows={4} maxLength={1200} placeholder="Tell us what you hope to learn or experience." required /></label>
        <label className="pilot-consent"><input type="checkbox" name="privacy_ack" value="yes" required /> I have read the <Link href="/pilot/privacy">pilot privacy information</Link> and understand that this is an application, not a confirmed place.</label>
        <label className="pilot-consent"><input type="checkbox" name="updates_opt_in" value="yes" /> I would also like to receive occasional JGT news and future learning announcements. (Optional)</label>
        <div className="pilot-honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <button className="member-submit" type="submit">Submit free application</button>
      </form>}
      <p className="pilot-small">There is no payment, no card collection and no automatic renewal. Submitting an application does not guarantee a place.</p>
      <p className="member-switch"><Link href="/pilot">← Back to the Founding Students pilot</Link></p>
    </section>
  </main></Layout>;
}
