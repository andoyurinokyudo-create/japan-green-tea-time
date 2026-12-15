import { Layout, PageHead } from '../../../components/Site';
import LessonRoom from './LessonRoom';
import { siteData } from '../../../data/site';
import { notFound } from 'next/navigation';

export function generateStaticParams() { return siteData.themes.map(t => ({ day: String(t.day) })); }

export default async function LearnPage({ params }: { params: Promise<{day:string}> }) {
  const { day } = await params;
  const theme = siteData.themes.find(t => t.day === Number(day));
  if (!theme) notFound();
  return <Layout><main><PageHead eyebrow={`Day ${theme.day} · ${theme.category}`} title={theme.title} description={`${theme.romanji} · ${theme.japanese} · ${theme.action_jp} (${theme.action_romaji})`} /><LessonRoom day={theme.day} title={theme.title} japanese={theme.japanese} romanji={theme.romanji} action={theme.action_jp} actionRomaji={theme.action_romaji} videos={'youtubeVideos' in theme ? [...theme.youtubeVideos] : theme.youtubeUrl ? [{url:theme.youtubeUrl,label:theme.youtubeLabel}] : []} /></main></Layout>;
}
