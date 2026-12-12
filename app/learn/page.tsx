import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Layout, PageHead } from '../../components/Site';
import { createClient } from '../../lib/supabase/server';

export default async function LearnPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?message=Sign%20in%20to%20access%20your%20member%20learning%20area.');
  const { data: profile } = await supabase.from('profiles').select('membership_plan, membership_status').eq('id', user.id).maybeSingle();
  const active = profile?.membership_status === 'active';
  if (!active) return <Layout><main className="member-page"><PageHead eyebrow="JGT member learning" title="Your lessons are waiting." description="Your account is signed in, but an active membership is needed to unlock the complete member learning area."/><section className="member-panel"><h2>Choose your learning path</h2><p>Beginner, Intermediate and Advanced memberships each include all 28 themes at that level. Complete includes all three levels. Lifetime provides permanent access to the complete JGT library.</p><Link className="member-submit member-link-button" href="/membership">Explore memberships</Link></section></main></Layout>;
  const plan = profile?.membership_plan;
  return <Layout><main className="member-page"><PageHead eyebrow="JGT member learning" title="Your 28-theme journey." description="Your membership is active. Choose a level to begin exploring the learning library."/><section className="member-panel dashboard-learning"><h2>{plan === 'lifetime' ? 'Lifetime' : plan ? plan.charAt(0).toUpperCase() + plan.slice(1) : 'Member'} access</h2><p>Lesson content is being organised into the member learning area. Your membership access is recognised.</p><Link href="/dashboard" className="member-inline-link">Back to your dashboard</Link></section></main></Layout>;
}
