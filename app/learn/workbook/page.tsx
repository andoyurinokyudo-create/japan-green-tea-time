import Link from 'next/link';
import { createHash } from 'node:crypto';
import { redirect } from 'next/navigation';
import { Layout, PageHead } from '../../../components/Site';
import { createClient } from '../../../lib/supabase/server';
import WorkbookClient from './WorkbookClient';
import './workbook.css';

export const metadata = {
  title: 'JGT Vocabulary Workbook',
  description: 'Build and review a personal Japanese vocabulary notebook with spaced retrieval.',
};

export default async function WorkbookPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?message=Sign%20in%20to%20open%20your%20JGT%20workbook.');

  const { data: profile } = await supabase.from('profiles').select('membership_status').eq('id', user.id).maybeSingle();
  const active = profile?.membership_status === 'active';
  const { data: pilot } = !active
    ? await supabase.from('jgt_pilot_entitlements').select('ends_at').eq('user_id', user.id).is('revoked_at', null).lte('starts_at', new Date().toISOString()).gt('ends_at', new Date().toISOString()).maybeSingle()
    : { data: null };

  if (!active && !pilot) redirect('/membership?message=Your%20JGT%20member%20workbook%20requires%20active%20learning%20access.');

  const storageScope = createHash('sha256').update(user.id).digest('hex').slice(0, 16);

  return <Layout><main className="member-page">
    <PageHead eyebrow="JGT member study companion" title="Your vocabulary workbook." description="Build a personal word bank from all 28 themes and revisit each item using a simple spaced-retrieval schedule." />
    <p><Link className="member-inline-link" href="/learn">← Back to your 28-theme learning area</Link></p>
    <WorkbookClient storageScope={storageScope} />
  </main></Layout>;
}
