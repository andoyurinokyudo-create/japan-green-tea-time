import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { notFound } from 'next/navigation';
import { createClient } from '../../../../lib/supabase/server';
import { Layout, PageHead } from '../../../../components/Site';
import DraftMarkdown from '../[day]/DraftMarkdown';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'JGT supplementary episode review', robots: { index: false, follow: false } };

export default async function SupplementaryLessonReviewPage() {
  const reviewer = process.env.JGT_CONTENT_REVIEW_EMAIL?.trim().toLowerCase();
  if (!reviewer) notFound();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email || user.email.toLowerCase() !== reviewer) notFound();

  let source = '';
  try {
    source = await readFile(path.join(process.cwd(), 'content', 'lessons', 'supplementary-episodes.md'), 'utf8');
  } catch {
    notFound();
  }

  return <Layout><main className="member-page draft-review-page">
    <div className="draft-warning"><strong>PRIVATE REVIEW DRAFT — NOT APPROVED FOR MEMBERS</strong><span>Supplementary media and cross-links for editorial review only.</span></div>
    <PageHead eyebrow="Private review · Supplementary episodes" title="Beyond the 28 themes." description="Owner-supplied side episodes and their connections to the core JGT programme." />
    <article className="member-panel draft-content"><DraftMarkdown source={source}/></article>
  </main></Layout>;
}
