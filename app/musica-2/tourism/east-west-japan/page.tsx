import { Layout, PageHead } from '../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/tourism/east-west-japan?authuser=0';

const comparisons = [
  ['Eastern Japan · 東日本', 'Explore the capital region and the landscapes stretching north and east: Tokyo, surrounding prefectures, Tohoku and Hokkaido. Discover contemporary city life alongside regional traditions, coastlines, mountains and seasonal travel.'],
  ['Western Japan · 西日本', 'Discover the cultural and historical routes of Kansai and the regions further west, including Chugoku, Shikoku and Kyushu. From historic cities and island landscapes to food cultures shaped by local communities.'],
  ['The journey between', 'Use the east–west perspective to connect places rather than treating them as isolated destinations. Consider the pace of travel, rail connections, regional food, local festivals and the stories that make each stop distinctive.'],
];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Tourism · Nationwide Japan" title="East & West Japan · 東日本と西日本" description="A cultural journey across Japan, exploring the different regional identities of the east and west." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Japan, from east to west</div>
        <h2>Two sides. Many ways to experience Japan.</h2>
        <p>Japan’s regional character changes as you travel. This chapter uses the east–west lens to explore differences in landscape, history, food, city life and local traditions, while celebrating the connections between them.</p>
        <a className="button" href={originalUrl} target="_blank" rel="noreferrer">Visit the original East & West Japan page ↗</a>
      </div>
      <section className="section">
        <div className="eyebrow">Explore the regions</div>
        <div className="grid">{comparisons.map(([title, copy]) => <article className="tile" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>
      <section className="section">
        <div className="eyebrow">A useful cultural note</div>
        <h2>Regional contrasts are starting points, not rules.</h2>
        <p className="sectionintro">The east–west distinction can introduce differences in dialect, cuisine, history and customs, but there is no single way to describe either half of Japan. Each prefecture and community has its own identity. The full edition can pair these themes with specific places, examples and language notes from the original material.</p>
      </section>
      <p><a className="textlink" href="/musica-2/tourism/nationwide">← Back to Nationwide Japan</a>　<a className="textlink" href="/musica-2">Musica 2 home →</a></p>
    </main>
  </Layout>;
}
