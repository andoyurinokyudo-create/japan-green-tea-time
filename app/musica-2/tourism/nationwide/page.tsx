import { Layout, PageHead } from '../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/tourism/nationwide?authuser=0';
const sections = [["Explore by region","Discover the distinctive character of Japan's regions, from Hokkaido and Tohoku to Kanto, Kansai, Chugoku, Shikoku, Kyushu and Okinawa."],["Travel with context","Connect destinations with local food, culture, landscapes, traditions and everyday life."],["Plan a journey","Use the regional stories as inspiration for building a route that fits your interests and pace."]];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Tourism" title="Nationwide Japan · 全国" description="A nationwide discovery of Japan, connecting destinations, regional character and travel inspiration." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Original Google Sites collection</div>
        <h2>Nationwide Japan — discover the everyday culture.</h2>
        <p>Explore Japan beyond a single city. This nationwide collection is a gateway to regional journeys, local stories and the many different ways to experience the country.</p>
        <a className="button" href={originalUrl} target="_blank" rel="noreferrer">Visit the original page ↗</a>
      </div>
      <section className="section">
        <div className="eyebrow">Explore this collection</div>
        <div className="grid">{sections.map(([title, copy]) => <article className="tile" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>
      <section className="section">
        <div className="eyebrow">Explore Japan by region</div>
        <h2>Choose your next journey.</h2>
        <div className="grid">
          <a className="tile" href="/musica-2/tourism/shikoku-chugoku"><small>Regional guide</small><h3>Shikoku & Chugoku · 四国・中国</h3><p>Seto Inland Sea, islands, pilgrimage routes and historic cities.</p><span className="textlink">Explore Shikoku & Chugoku →</span></a>
          <a className="tile" href="/musica-2/tourism/south-japan"><small>Regional guide</small><h3>South Japan · 南日本</h3><p>Kyushu, Okinawa, hot springs and subtropical island culture.</p><span className="textlink">Explore South Japan →</span></a>
          <a className="tile" href="/musica-2/tourism/east-west-japan"><small>Regional comparison</small><h3>East & West Japan · 東西</h3><p>Explore regional identities, culture and journeys across Japan.</p><span className="textlink">Explore East & West Japan →</span></a>
          <a className="tile" href="/musica-2/tourism/north-japan"><small>Regional guide</small><h3>North Japan · 北日本</h3><p>Hokkaido, Tohoku, seasonal landscapes and northern culture.</p><span className="textlink">Explore North Japan →</span></a>
          <a className="tile" href="/musica-2/tourism/central-japan"><small>Regional guide</small><h3>Central Japan · 中部地方</h3><p>Shizuoka, the Japanese Alps, historic routes and regional culture.</p><span className="textlink">Explore Central Japan →</span></a>
          <a className="tile" href="/musica-2/tourism/central-japan/shizuoka-walking-map"><small>Local walking guide</small><h3>Shizuoka Walking Map · 静岡散策</h3><p>Explore Shizuoka on foot, one neighbourhood and discovery at a time.</p><span className="textlink">Open the walking map →</span></a>
        </div>
      </section>
      <section className="section">
        <div className="eyebrow">Learn through real situations</div>
        <h2>Language, place and culture.</h2>
        <p className="sectionintro">The redesigned edition will bring together the original page's media and recommendations with practical Japanese, cultural context and carefully checked travel information. Original content remains available through the source link above.</p>
      </section>
      <p><a className="textlink" href="/musica-2">← Back to Musica 2</a>　<a className="textlink" href="/musica-2/fooddrink/food">Explore Food →</a></p>
    </main>
  </Layout>;
}
