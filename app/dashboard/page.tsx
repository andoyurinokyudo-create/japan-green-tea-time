import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Layout, PageHead } from '../../components/Site';
import { createClient } from '../../lib/supabase/server';
import { signOut } from '../actions/auth';

type Profile = { membership_plan: string | null; subscription_status: string | null };

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?message=Please%20sign%20in%20to%20view%20your%20dashboard.');
  const { data } = await supabase.from('profiles').select('membership_plan, subscription_status').eq('id', user.id).maybeSingle();
  const profile = data as Profile | null;
  const active = profile?.subscription_status === 'active' || profile?.subscription_status === 'trialing';
  const plan = profile?.membership_plan;

  return (
    <Layout>
      <main className="member-page">
        <PageHead eyebrow="Your JGT space" title="Your learning dashboard." description="A home for your membership, Japanese learning and progress." />
        {params.welcome && <p className="member-success">Your account is ready. Welcome to Japan Green Tea Time!</p>}
        <section className="dashboard-grid">
          <article className="member-panel dashboard-card">
            <span className="member-kicker">ACCOUNT</span>
            <h2>Welcome</h2>
            <p>{user.email}</p>
            <form action={signOut}><button className="member-text-button" type="submit">Sign out</button></form>
          </article>
          <article className="member-panel dashboard-card">
            <span className="member-kicker">MEMBERSHIP</span>
            <h2>{active ? `${plan || 'JGT'} membership` : 'No active membership yet'}</h2>
            <p>{active ? 'Your membership is active. Your learning access will appear here.' : 'Your account is ready. When you purchase a membership, your plan and access will be connected here.'}</p>
            <Link className="member-inline-link" href="/membership">View membership plans</Link>
          </article>
        </section>
        <section className="member-panel dashboard-learning">
          <span className="member-kicker">THE 28-THEME JOURNEY</span>
          <h2>Keep discovering Japan.</h2>
          <p>Explore the public JGT themes while your member learning area is being prepared. Paid lesson access will be enabled when your membership is confirmed.</p>
          <Link className="member-submit member-link-button" href="/themes">Explore the 28 themes</Link>
        </section>
      </main>
    </Layout>
  );
}
