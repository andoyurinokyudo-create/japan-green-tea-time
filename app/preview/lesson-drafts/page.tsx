import { notFound } from 'next/navigation';
import { createClient } from '../../../lib/supabase/server';
import ReviewIndex from './ReviewIndex';
import './draft-review.css';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Private JGT lesson review', robots: { index: false, follow: false } };

export default async function LessonDraftReviewPage() {
  const reviewer = process.env.JGT_CONTENT_REVIEW_EMAIL?.trim().toLowerCase();
  if (!reviewer) notFound();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email || user.email.toLowerCase() !== reviewer) notFound();
  return <ReviewIndex />;
}
