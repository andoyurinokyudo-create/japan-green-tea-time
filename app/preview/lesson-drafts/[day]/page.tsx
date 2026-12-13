import { readFile } from 'node:fs/promises';
import path from 'node:path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '../../../../lib/supabase/server';
import { Layout, PageHead } from '../../../../components/Site';
import { siteData } from '../../../../data/site';
import DraftMarkdown from './DraftMarkdown';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const metadata = { robots: { index: false, follow: false } };

const lessonFiles: Record<number, string> = {
  1:'day-01-tabemono.md', 2:'day-02-nomimono.md', 3:'day-03-asagohan-to-pan.md',
  4:'day-04-konbini-to-okashi.md', 5:'day-05-karaoke-to-uta.md', 6:'day-06-tohoku.md',
  7:'day-07-fuji-san.md', 8:'day-08-kansai.md', 9:'day-09-kanji.md', 10:'day-10-reigi.md',
  11:'day-11-owarai.md', 12:'day-12-shinkansen-densha.md', 13:'day-13-kaisha.md',
  14:'day-14-rekishi.md', 15:'day-15-onsen.md', 16:'day-16-kouun.md',
  17:'day-17-fuku-furugi-kimono.md', 18:'day-18-kosui.md', 19:'day-19-matsuri.md',
  20:'day-20-eiga.md', 21:'day-21-takarakuji.md', 22:'day-22-news.md',
  23:'day-23-natsuasobi.md', 24:'day-24-asobigokoro.md',
  25:'day-25-geemu-hyakunin-isshu.md', 26:'day-26-ghibli.md',
  27:'day-27-kenkou.md', 28:'day-28-sports.md'
};

export default async function LessonDraftPage({ params }: { params: Promise<{ day: string }> }) {
  const reviewer = process.env.JGT_CONTENT_REVIEW_EMAIL?.trim().toLowerCase();
  if (!reviewer) notFound();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email || user.email.toLowerCase() !== reviewer) notFound();

  const { day: rawDay } = await params;
  const day = Number(rawDay);
  const filename = lessonFiles[day];
  const theme = siteData.themes.find(item => item.day === day);
  if (!filename || !theme) notFound();

  let source = '';
  try {
    source = await readFile(path.join(process.cwd(), 'content', 'lessons', filename), 'utf8');
  } catch {
    notFound();
  }

  return <Layout><main className="member-page draft-review-page">
    <div className="draft-warning"><strong>PRIVATE REVIEW DRAFT — NOT APPROVED FOR MEMBERS</strong><span>This page is only visible to the configured JGT content reviewer. It does not unlock or replace a paid lesson.</span></div>
    <PageHead eyebrow={`Private review · Day ${day} of 28`} title={`${theme.title} — lesson draft.`} description={`${theme.romanji} · ${theme.japanese}. Review the structure and content before any member-facing release.`} />
    <article className="member-panel draft-content"><DraftMarkdown source={source}/></article>
    <nav className="draft-review-nav" aria-label="Draft navigation">
      {day > 1 && <Link className="member-inline-link" href={`/preview/lesson-drafts/${day-1}`}>← Previous draft</Link>}
      <Link className="member-inline-link" href="/preview/lesson-drafts">All 28 drafts</Link>
      {day < 28 && <Link className="member-inline-link" href={`/preview/lesson-drafts/${day+1}`}>Next draft →</Link>}
    </nav>
  </main></Layout>;
}
