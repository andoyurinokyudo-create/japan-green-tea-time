import { Layout, PageHead } from '../../../components/Site';
import LessonRoom from './LessonRoom';
import { siteData } from '../../../data/site';
import { notFound } from 'next/navigation';
import { lessonEditorial } from '../../../data/lesson-content';

type LessonTheme = {
  day: number;
  romanji: string;
  japanese: string;
  title: string;
  category: string;
  action_jp: string;
  action_romaji: string;
  youtubeVideos?: readonly { url: string; label: string }[];
  youtubeUrl?: string;
  youtubeLabel?: string;
  sourceUrl?: string;
  sourceUrls?: readonly { url: string; label: string }[];
};

export function generateStaticParams() {
  return siteData.themes.map(theme => ({ day: String(theme.day) }));
}

export default async function LearnPage({ params }: { params: Promise<{ day: string }> }) {
  const { day } = await params;
  const themes = siteData.themes as readonly LessonTheme[];
  const theme = themes.find(item => item.day === Number(day));
  if (!theme) notFound();

  const videos = theme.youtubeVideos
    ? [...theme.youtubeVideos]
    : theme.youtubeUrl
      ? [{ url: theme.youtubeUrl, label: theme.youtubeLabel || theme.title }]
      : [];

  return (
    <Layout>
      <main>
        <PageHead
          eyebrow={`Day ${theme.day} · ${theme.category}`}
          title={theme.title}
          description={`${theme.romanji} · ${theme.japanese} · ${theme.action_jp} (${theme.action_romaji})`}
        />
        <LessonRoom
          day={theme.day}
          title={theme.title}
          japanese={theme.japanese}
          romanji={theme.romanji}
          action={theme.action_jp}
          actionRomaji={theme.action_romaji}
          videos={videos}
          lessonContent={lessonEditorial[theme.day]}
          sourceLinks={theme.sourceUrls ? [...theme.sourceUrls] : theme.sourceUrl ? [{url:theme.sourceUrl,label:'Original JGT reference page'}] : []}
        />
      </main>
    </Layout>
  );
}
