import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Layout, PageHead } from '../../components/Site';
import { createClient } from '../../lib/supabase/server';
import { siteData } from '../../data/site';
import { interactiveLessons } from '../../data/interactive-lessons';

export const metadata = { title: 'Creator Studio' };

export default async function CreatorStudioPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?message=Sign%20in%20to%20continue.');
  // Admin access is based only on trusted Supabase app_metadata, never user-editable user_metadata.
  if (user.app_metadata?.jgt_role !== 'admin') notFound();

  const themes = siteData.themes;
  const lessonCount = Object.keys(interactiveLessons).length;
  const questionCount = Object.values(interactiveLessons).reduce(
    (total, lesson) => total + lesson.questions.beginner.length + lesson.questions.intermediate.length + lesson.questions.advanced.length,
    0
  );
  const mediaCount = Object.values(interactiveLessons).reduce((total, lesson) => total + lesson.media.length, 0);
  const videoCount = Object.values(interactiveLessons).reduce((total, lesson) => total + lesson.media.filter(item => /youtu\.be|youtube\.com/i.test(item.url)).length, 0);

  return (
    <Layout>
      <main className="member-page">
        <PageHead
          eyebrow="Private JGT workspace"
          title="Creator Studio."
          description="A protected editorial overview of the original 28-theme programme, its lesson materials and linked media."
        />
        <section className="dashboard-grid">
          <article className="member-panel dashboard-card">
            <span className="member-kicker">INTERACTIVE LESSONS</span>
            <h2>{lessonCount + 1} / 28</h2>
            <p>Day 1 retains its dedicated lesson. Days 2–28 use the shared interactive lesson engine.</p>
          </article>
          <article className="member-panel dashboard-card">
            <span className="member-kicker">QUIZ QUESTIONS</span>
            <h2>{questionCount + 3}</h2>
            <p>Theme-specific questions across Beginner, Intermediate and Advanced for Days 2–28, plus the Day 1 quiz.</p>
          </article>
          <article className="member-panel dashboard-card">
            <span className="member-kicker">LINKED MEDIA & SOURCES</span>
            <h2>{mediaCount}</h2>
            <p>{videoCount} YouTube links are included in the Days 2–28 lesson resources, alongside original source pages and podcast references.</p>
          </article>
        </section>

        <section className="section">
          <div className="eyebrow">Editorial index · original order preserved</div>
          <h2>28 themes, one learning journey.</h2>
          <p className="sectionintro">Review the programme structure and open each lesson’s current learner view. This workspace is read-only: it does not alter published content, memberships, payments or learner records.</p>
          <div className="grid">
            {themes.map(theme => {
              const lesson = interactiveLessons[theme.day];
              const media = lesson?.media ?? [];
              const videos = media.filter(item => /youtu\.be|youtube\.com/i.test(item.url));
              const sourceLinks = media.filter(item => !/youtu\.be|youtube\.com/i.test(item.url));
              const questions = lesson
                ? lesson.questions.beginner.length + lesson.questions.intermediate.length + lesson.questions.advanced.length
                : 3;
              return (
                <article className="tile" key={theme.day}>
                  <small>Day {theme.day} · {theme.category}</small>
                  <h3>{theme.title}</h3>
                  <p>{theme.japanese} · {theme.romanji}</p>
                  <p>{questions} quiz questions · {videos.length} video links · {sourceLinks.length} other resources</p>
                  <p><Link className="textlink" href={theme.day === 1 ? '/learn/1' : '/learn/' + theme.day}>Open lesson view →</Link></p>
                  {videos.slice(0, 3).map((video, index) => (
                    <p key={video.url}><a className="textlink" href={video.url} target="_blank" rel="noreferrer">Video {index + 1}: {video.label} ↗</a></p>
                  ))}
                  {sourceLinks.slice(0, 2).map((item) => (
                    <p key={item.url}><a className="textlink" href={item.url} target="_blank" rel="noreferrer">{item.label} ↗</a></p>
                  ))}
                </article>
              );
            })}
          </div>
        </section>

        <section className="member-panel dashboard-learning">
          <span className="member-kicker">SAFE EDITORIAL WORKFLOW</span>
          <h2>Content changes stay controlled.</h2>
          <p>This first Creator Studio release is an editorial audit surface, not a live CMS. Content editing and publishing will be enabled only after a separate staging database and an explicit JGT administrator role are configured. No live database migration has been run.</p>
          <p className="member-plan-detail">Signed in as {user.email}. Admin access is verified using Supabase app_metadata.</p>
          <Link className="member-inline-link" href="/dashboard">Return to your JGT dashboard →</Link>
        </section>
      </main>
    </Layout>
  );
}
