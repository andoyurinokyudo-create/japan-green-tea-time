import Link from 'next/link';
import { signUp } from '../actions/auth';
import { Layout, PageHead } from '../../components/Site';

const planDetails: Record<string, { name: string; price: string; access: string }> = {
  beginner: { name: 'Beginner', price: '£20/month', access: 'All 28 themes at Beginner level' },
  intermediate: { name: 'Intermediate', price: '£20/month', access: 'All 28 themes at Intermediate level' },
  advanced: { name: 'Advanced', price: '£20/month', access: 'All 28 themes at Advanced level' },
  complete: { name: 'Complete', price: '£50/month', access: 'All 28 themes across Beginner, Intermediate and Advanced' },
  lifetime: { name: 'Lifetime', price: '£300 one-time', access: 'Permanent access to all 28 themes across all three learning levels' },
};

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ error?: string; plan?: string }> }) {
  const params = await searchParams;
  const selectedPlan = params.plan && planDetails[params.plan] ? planDetails[params.plan] : null;
  return <Layout><main className="member-page"><PageHead eyebrow="Start your JGT journey" title="Create your account." description="Set up your personal account to access your membership and learning progress." />
    <section className="member-panel">
      {selectedPlan && <div className="member-selected-plan"><span className="member-kicker">YOUR SELECTED MEMBERSHIP</span><h2>{selectedPlan.name}</h2><p><strong>{selectedPlan.price}</strong> · {selectedPlan.access}</p><p>We will keep this selection with your account. No payment is taken until checkout is available.</p></div>}
      {params.error && <p className="member-alert" role="alert">{params.error}</p>}
      <form action={signUp} className="member-form">
        {selectedPlan && <input type="hidden" name="plan" value={params.plan} />}
        <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
        <label>Password<input name="password" type="password" autoComplete="new-password" minLength={8} required /><small>Use at least 8 characters.</small></label>
        <button className="member-submit" type="submit">Create account</button>
      </form>
      <p className="member-switch">Already have an account? <Link href="/login">Sign in</Link></p>
      <p className="member-terms">Creating an account does not start a paid subscription. Your selected plan is saved as a preference only; paid access begins only after checkout is completed and verified. Lifetime is a one-time £300 payment, not a subscription.</p>
    </section>
  </main></Layout>;
}
