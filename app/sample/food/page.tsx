import Link from 'next/link';
import { Layout, PageHead } from '../../../components/Site';
import './sample.css';

export const metadata = {
  title: 'Free Japanese Lesson Sample',
  description: 'Try a short Japan Green Tea Time Japanese lesson sample about Japanese food and restaurant language.',
};

export default function FreeFoodSample() {
  return (
    <Layout>
      <main className="jgt-sample">
        <PageHead
          eyebrow="A free JGT lesson preview · Day 1"
          title="食べ物 — Tabemono."
          description="A small taste of the Japan Green Tea Time learning experience. Explore useful restaurant Japanese, listen to an original JGT video and podcast, and discover how language connects with everyday food culture."
        />
        <section className="sample-intro">
          <span className="eyebrow">YOUR FIRST FIVE MINUTES</span>
          <h2>Start with three useful expressions.</h2>
          <div className="sample-vocab">
            <article><strong>おすすめは何ですか。</strong><span>Osusume wa nan desu ka?</span><p>What do you recommend?</p></article>
            <article><strong>これをください。</strong><span>Kore o kudasai.</span><p>This one, please.</p></article>
            <article><strong>お会計をお願いします。</strong><span>Okaikei o onegaishimasu.</span><p>The bill, please.</p></article>
          </div>
        </section>
        <section className="sample-media">
          <div>
            <span className="eyebrow">WATCH · ORIGINAL JGT MEDIA</span>
            <h2>Food / Tabemono</h2>
            <p>Watch the original Day 1 featured video. The full member lesson includes additional cultural notes, vocabulary, roleplay and guided practice.</p>
          </div>
          <div className="sample-video">
            <iframe src="https://www.youtube-nocookie.com/embed/viQPExRmxdk" title="Japan Green Tea Time Day 1 Food sample video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          </div>
        </section>
        <section className="sample-dialogue">
          <span className="eyebrow">TRY A REAL-LIFE MOMENT</span>
          <h2>At a Japanese restaurant.</h2>
          <div className="sample-line"><small>STAFF</small><strong>ご注文はお決まりですか。</strong><p>Are you ready to order?</p></div>
          <div className="sample-line"><small>YOU</small><strong>おすすめは何ですか。</strong><p>What do you recommend?</p></div>
          <div className="sample-line"><small>STAFF</small><strong>本日のおすすめはこちらです。</strong><p>Today's recommendation is this one.</p></div>
          <div className="sample-line"><small>YOU</small><strong>では、これをください。</strong><p>Then, this one, please.</p></div>
        </section>
        <section className="sample-listen">
          <span className="eyebrow">LISTEN · THE ORIGINAL JGT PODCAST</span>
          <h2>Episode 1 · Food / Tabemono</h2>
          <p>Continue with the original JGT podcast episode.</p>
          <a className="button" href="https://music.amazon.com/podcasts/61e3f442-f6ac-49d3-b613-3e9b29bf3823/episodes/176f4837-aa3e-4e43-8224-4cba52328086/japan-green-tea-time-episode-1-food-tabemono" target="_blank" rel="noreferrer">Listen to the episode ↗</a>
          <p className="sample-source"><a href="https://sites.google.com/view/order-food-japanese-restaurant/food" target="_blank" rel="noreferrer">Explore the original JGT Day 1 Food page ↗</a></p>
        </section>
        <section className="sample-join">
          <span className="eyebrow">GO FURTHER WITH JGT</span>
          <h2>One theme. Three learning levels. A whole new way to discover Japan.</h2>
          <p>The complete member lessons include structured Beginner, Intermediate and Advanced pathways, all 28 themes, detailed quizzes with feedback, writing and speaking activities, cultural stories and curated media.</p>
          <Link className="button" href="/membership#plans">Explore JGT membership</Link>
          <p className="sample-note">This preview is free and does not require an account. Member quizzes and the complete interactive lesson activities remain behind the membership access checks.</p>
        </section>
      </main>
    </Layout>
  );
}
