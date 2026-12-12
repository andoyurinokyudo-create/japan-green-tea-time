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

  return <Layout><main className="member-page"><PageHead eyebrow="Your JGT space" title="Your learning dashboard." description="A home for your membership, Japanese learning and progress." />
    {params.welcome && <p className="member-success">Your account is ready. Welcome to Japan Green Tea Time!</p>}
    <section className="dashboard-grid">
      <article className="member-panel dashboard-card"><span className="member-kicker">ACCOUNT</span><h2>Welcome</h2><p>{user.email}</p><form action={signOut}><butto¶»§q«^