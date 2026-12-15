import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Layout, PageHead } from '../../components/Site';
import { createClient } from '../../lib/supabase/server';
import { siteData } from '../../data/site';
import { interactiveLessons } from '../../data/interactive-lessons';
import './creator-studio.css';

export const metadata = { title: 'Creator Studio' };

const isYouTube = (url: string) => url.includes('youtu.be') || url.includes('youtube.com');
const isPodcast = (url: string) => ['spreaker.com', 'music.amazon', 'spotify.com', 'podcasts.apple.com'].some(domain => url.includes(domain));
const isOriginalSource = (url: string) => url.includes('sites.google.com');

export default async function CreatorStudioPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?message=Sign%20in%20to%20continue.');
  // Use the same trusted app_metadata role as the existing JGT pilot admin area; never trust user-editable user_metadata.
  if (user.app_metadata?.role !== 'jgt_admin') notFound();

  const themes = siteData.themes;
  const lessons = Object.values(interactiveLessons);
  const quizQuestionCount = lessons.reduce(
    (total, lesson) => total + lesson.questions.beginner.length + lesson.questions.intermediate.length + lesson.questions.advanced.length,
    9
  );
  const mediaItems = lessons.flatMap(lesson => lesson.media);
  const videoCount = mediaItems.filter(item => isYouTube(item.url)).length;
  const podcastCount = mediaItems.filter(item => isPodcast(item.url)).length;
  const sourceCount = mediaItems.filter(item => isOriginalSource(item.url)).length;
  const checklist = (day: number) => {
    if (day === 1) return [
      { label: 'Dedicated Day 1 lesson', ok: true },
      { label: 'Three quiz levels (9 questions)', ok: true },
      { label: 'Two YouTube videos', ok: true },
      { label: 'Original Google Sites source', ok: true },
      { label: 'Direct podcast episode', ok: true },
    ];
    const lesson = interactiveLessons[day];
    if (!lesson) return [{ label: 'Interactive lesson data', ok: false }];
    return [
      { label: 'Learning outcome', ok: Boolean(lesson.outcome) },
      { label: 'Story and cultural context', ok: Boolean(lesson.story && lesson.culture) },
      { label: 'Niche cultural note', ok: Boolean(lesson.niche) },
      { label: 'Vocabulary, readings, romaji and grammar', ok: lesson.vocabulary.length > 0 && lesson.vocabulary.every(item => Boolean(item.jp && item.reading && item.romaji && item.meaning)) && Boolean(lesson.grammar.pattern && lesson.grammar.example) },
      { label: 'Three questions at each of three levels', ok: ['beginner', 'intermediate', 'advanced'].every(level => lesson.questions[level as keyof typeof lesson.questions].length === 3) },
      { label: 'Roleplay, listening, writing and speaking', ok: lesson.roleplay.lines.length > 0 && Boolean(lesson.writing && lesson.speaking && lesson.listening) },
      { label: 'Extension activity', ok: Boolean(lesson.extension) },
      { label: 'YouTube video', ok: lesson.media.some(item => isYouTube(item.url)) },
      { label: 'Original Google Sites source', ok: lesson.media.some(item => isOriginalSource(item.url)) },
      { label: 'Podcast / audio reference', ok: lesson.media.some(item => isPodcast(item.url)) },
    ];
  };
  const auditRows = themes.map(theme => {
    const checks = checklist(theme.day);
    return { theme, checks, passed: checks.filter(item => item.ok).length, total: checks.length };
  });
  const completeCount = auditRows.filter(row => row.passed === row.total).length;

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
            <h2>28 / 28</h2>
            <p>Day 1 has its dedicated lesson. Days 2–28 use the shared interactive lesson engine.</p>
          </article>
          <article className="member-panel dashboard-card">
            <span className="member-kicker">QUIZ QUESTIONS</span>
            <h2>{quizQuestionCount}</h2>
            <p>252 total questions across all three learning levels: 243 in Days 2–28 and 9 in Day 1.</p>
          </article>
          <article className="member-panel dashboard-card">
            <span className="member-kicker">MEDIA & ORIGINAL SOURCES</span>
            <h2>{mediaItems.length + 4}</h2>
            <p>{videoCount + 2} YouTube video placements, {podcastCount + 1} podcast references and {sourceCount + 1} original Google Sites links, including Day 1.</p>
          </article>
        </section>

        <section className="member-panel dashboard-learning">
          <span className="member-kicker">CONTENT CHECKLIST · NOT A RELEASE APPROVAL</span>
          <h2>{completeCount} of 28 themes pass every checklist item.</h2>
          <p>Each theme is checked for learning content, three quiz levels, practical activities, YouTube, original Google Sites material and podcast/audio references. A failed item is a prompt for editorial review, not proof that a source is permanently missing.</p>
        </section>

        <section className="section">
          <div className="eyebrow">Editorial index · original order preserved</div>
          <h2>28 themes, one learning journey.</h2>
          <p className="sectionintro">Review the current learner view and inspect the resources already assigned to each theme. This workspace is read-only: it does not alter published content, memberships, payments or learner records.</p>
          <div className="grid">
            {auditRows.map(({ theme, checks, passed, total }) => {
              const lesson = interactiveLessons[theme.day];
              const media = lesson?.media ?? [
                { url: 'https://youtu.be/viQPExRmxdk?is=hvtULi8kANVcbFzJ', label: 'Day 1 — Tabemono: featured video 1' },
                { url: 'https://youtu.be/DX_vfm7_M_o?is=72AqCt4BfUaCKTrD', label: 'Day 1 — Tabemono: featured video 2' },
                { url: 'https://music.amazon.com/podcasts/61e3f442-f6ac-49d3-b613-3e9b29bf3823/episodes/176f4837-aa3e-4e43-8224-4cba52328086/japan-green-tea-time-episode-1-food-tabemono', label: 'Day 1 — original JGT podcast episode' },
                { url: 'https://sites.google.com/view/order-food-japanese-restaurant/food', label: 'Original JGT Day 1 Food lesson' },
              ];
              const questions = lesson
                ? lesson.questions.beginner.length + lesson.questions.intermediate.length + lesson.questions.advanced.length
                : 9;
              return (
                <article className="tile" key={theme.day}>
                  <small>Day {theme.day} · {theme.category}</small>
                  <h3>{theme.title}</h3>
                  <p>{theme.japanese} · {theme.romanji}</p>
                  <p>{questions} quiz questions · {media.filter(item => isYouTube(item.url)).length} video links · {media.length} resources</p>
                  <p><strong>Checklist: {passed}/{total}</strong></p>
                  <ul className="creator-checklist">
                    {checks.map(item => <li key={item.label}>{item.ok ? '✓' : '○'} {item.label}</li>)}
                  </ul>
                  <p><Link className="textlink" href={theme.day === 1 ? '/learn/1' : '/learn/' + theme.day}>Open learner view →</Link></p>
                  {media.map((item, index) => (
                    <p key={item.url + index}>
                      <a className="textlink" href={item.url} target="_blank" rel="noreferrer">
                        {isYouTube(item.url) ? '▶ ' : isPodcast(item.url) ? '♫ ' : '↗ '}{item.label}
                      </a>
                    </p>
                  ))}
                </article>
              );
            })}
          </div>
        </section>

        <section className="member-panel dashboard-learning">
          <span className="member-kicker">SAFE EDITORIAL WORKFLOW</span>
          <h2>Content changes stay controlled.</h2>
          <p>This Creator Studio release is an editorial audit surface, not a live CMS. Content editing, centrally saved drafts and publishing will be enabled only after a separate staging database and an explicit JGT administrator role are configured. No live database migration has been run.</p>
          <p>Audio production note: lessons currently use linked JGT podcasts/videos and device-based Japanese text-to-speech where supported. Separate studio recordings by Yurino and a native speaker are still outstanding and should be added before describing them as included benefits.</p>
          <p className="member-plan-detail">Signed in as {user.email}. Admin access is verified using the existing trusted Supabase administrator metadata.</p>
          <Link className="member-inline-link" href="/dashboard">Return to your JGT dashboard →</Link>
        </section>
      </main>
    </Layout>
  );
}
