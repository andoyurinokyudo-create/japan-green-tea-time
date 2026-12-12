import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Layout, PageHead } from '../../../components/Site';
import { YouTubeFeature } from '../../../components/YouTubeFeature';
import { siteData } from '../../../data/site';

export function generateStaticParams() {
  return siteData.themes.map((theme) => ({ day: String(theme.day) }));
}

export default async function Episode({ params }: { params: Promise<{ day: string }> }) {
  const { day } = await params;
  const theme = siteData.themes.find((item) => item.day === Number(day));
  if (!theme) notFound();

  const episode = siteData.episodes.find((item) => item.day === theme.day);

  return (
    <Layout>
      <PageHead
        eyebrow={`musica-2 · episode ${theme.day}`}
        title={theme.title}
        description={`${theme.romanji} · ${theme.japanese} · ${theme.category}`}
      />
      <article className="content">
        <div className="tag">Day {theme.day} / 28</div>
        <h2>{theme.title}</h2>
        <p><strong>{theme.action_jp} — {theme.action_romaji}</strong></p>
        <p>This is the dedicated episode page for the original Japan Green Tea Time theme <em>{theme.title}</em>. The page is ready for the original musica-2 episode text, images, listening links and supporting materials.</p>

        {episode ? (
          <div className="episodebox">
            <div className="tag">Available Spreaker recording · {episode.duration}</div>
            <h3>{episode.title}</h3>
            <a className="button" href={episode.url} target="_blank" rel="noreferrer">Listen on Spreaker</a>
          </div>
        ) : (
          <div className="notice">Original episode content and a confirmed listening link have not yet been provided for this day. This is a reserved page, not an invented episode.</div>
        )}

        <YouTubeFeature
          title={theme.title}
          youtubeUrl={theme.youtubeUrl}
          youtubeLabel={theme.youtubeLabel}
          youtubeVideos={"youtubeVideos" in theme ? [...theme.youtubeVideos] : []}
        />

        <p><Link className="textlink" href="/themes">← Back to 28 Titles</Link>　<Link className="textlink" href="/episodes">All episodes →</Link></p>
      </article>
    </Layout>
  );
}
