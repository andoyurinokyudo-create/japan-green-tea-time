import Link from 'next/link';
import { signUp } from '../actions/auth';
import { Layout, PageHead } from '../../components/Site';

const planDetails: Record<string, { name: string; price: string; access: string }> = {
  beginner: { name: 'Beginner', price: 'Â£20/month', access: 'All 28 themes at Beginner level' },
  intermediate: { name: 'Intermediate', price: 'Â£20/month', access: 'All 28 themes at Intermediate level' },
  advanced: { name: 'Advanced', price: 'Â£20/month', access: 'All 28 themes at Advanced level' },
  complete: { name: 'Complete', price: 'Â£50/month', access: 'All 28 themes across Beginner, Intermediate and Advanced' },
};

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ error?: string; plan?: string }> }) {
  const params = await searchParams;
  const selectedPlan = params.plan && planDetails[params.plan] ? planDetails[params.plan] : null;
  return <Layout><main className="member-page"><PageHead eyebrow="Start your JGT journey" title="Create your account." description="Set up your personal account to access your membership and learning progress." />
    <section className="member-panel">
      {selectedPlan && <div className="member-selected-plan"><span className="member-kicker">YOUR SELECTED MEMBERSHIP</span><h2>{selectedPlan.name}</h2><p><strong>{selectedPlan.price}</strong> Â· {selectedPlan.access}</p><p>We will keep this selection with your account. No payment is taken until checkout is available.</p></div>}
     ¶»§q«^