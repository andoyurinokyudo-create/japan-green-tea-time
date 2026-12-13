import { Layout, PageHead } from '../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/tourism/south-japan?authuser=0';
const regions = [
  ['Kyushu · 九州', 'Explore volcanic landscapes, hot springs, historic port cities, island coastlines and a rich food culture across Fukuoka, Saga, Nagasaki, Kumamoto, Oita, Miyazaki and Kagoshima.'],
  ['Okinawa · 沖縄', 'Discover the Ryukyu Islands’ distinct history and culture, subtropical nature, traditional music, crafts, cuisine and beautiful marine environments.'],
  ['Southern island life', 'From onsen towns and active volcanoes to beaches and remote islands, southern Japan offers varied climates and ways of life. Respect local nature and communities when exploring.'],
];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Tourism · Southern Japan" title="South Japan · 南日本" description="A journey through Kyushu and Okinawa, from volcanic landscapes and hot springs to subtropical island culture." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Kyushu & Okinawa · 九州と沖縄</div>
        <h2>From volcanoes to subtropical islands.</h2>
        <p>Southern Japan brings together dramatic natural landscapes, hot spring culture, historic international connections, regional cuisine and the distinctive island heritage of Okinawa.</p>
        <a className="button" href={originalUrl} target="_blank" rel="noreferrer">Visit the original South Japan page ↗</a>
      </div>
      <section className="section">
        <div className="eyebrow">Explore the south</div>
        <div className="grid">{regions.map(([title, copy]) => <article className="tile" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>
      <section className="section">
        <div className="eyebrow">Culture & nature</div>
        <h2>Different islands, distinct identities.</h2>
        <p className="sectionintro">Kyushu and Okinawa should not be treated as one uniform destination. Their histories, languages, food traditions and landscapes differ considerably. The full guide can explore those differences through local stories, practical Japanese and responsible travel advice.</p>
      </section>
      <p><a className="textlink" href="/musica-2/tourism/nationwide">← Back to Nationwide Japan</a>　<a className="textlink" href="/musica-2">Musica 2 home →</a></p>
    </main>
  </Layout>;
}
