import { Layout, PageHead } from '../../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/tourism/shikoku-chugoku?authuser=0';
const regions = [
  ['Shikoku · 四国', 'Four prefectures, island landscapes, pilgrimage routes, coastal towns and distinctive local food. Discover the Shimanami Kaido area, the Seto Inland Sea, gardens, art islands and the 88-temple pilgrimage tradition.'],
  ['Chugoku · 中国地方', 'Western Honshu brings together Hiroshima and its peace heritage, Okayama’s gardens and historic districts, Tottori’s sand dunes, Shimane’s shrine culture and Yamaguchi’s coastal scenery.'],
  ['Across the Seto Inland Sea', 'Ferries, bridges and island routes connect Shikoku with the Chugoku region. The sea is not just a boundary: it is part of the journey, shaping trade, food, landscapes and everyday life.'],
];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Tourism · Western Japan" title="Shikoku & Chugoku · 四国と中国地方" description="Island journeys, the Seto Inland Sea, historic places and regional culture across western Japan." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Western Japan · 西日本</div>
        <h2>Across islands, bridges and inland seas.</h2>
        <p>Shikoku and Chugoku meet around the Seto Inland Sea. This chapter connects pilgrimage traditions, historic cities, island-hopping routes, art, coastlines and local food.</p>
        <a className="button" href={originalUrl} target="_blank" rel="noreferrer">Visit the original Shikoku & Chugoku page ↗</a>
      </div>
      <section className="section">
        <div className="eyebrow">Explore the regions</div>
        <div className="grid">{regions.map(([title, copy]) => <article className="tile" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>
      <section className="section">
        <div className="eyebrow">Travel with context</div>
        <h2>More than a route between destinations.</h2>
        <p className="sectionintro">The Seto Inland Sea links communities with distinct histories and local identities. A complete guide can pair each destination with transport notes, seasonal events, food vocabulary and cultural etiquette. Check current ferry and rail timetables before travel.</p>
      </section>
      <p><a className="textlink" href="/musica-2/tourism/nationwide">← Back to Nationwide Japan</a>　<a className="textlink" href="/musica-2">Musica 2 home →</a></p>
    </main>
  </Layout>;
}
