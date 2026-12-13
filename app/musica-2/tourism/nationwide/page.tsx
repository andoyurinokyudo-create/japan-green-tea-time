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
        <div className="eyebrow">Learn through real situations</div>
        <h2>Language, place and culture.</h2>
        <p className="sectionintro">The redesigned edition will bring together the original page's media and recommendations with practical Japanese, cultural context and carefully checked travel information. Original content remains available through the source link above.</p>
      </section>
      <p><a className="textlink" href="/musica-2">← Back to Musica 2</a>　<a className="textlink" href="/musica-2/fooddrink/food">Explore Food →</a></p>
    </main>
  </Layout>;
}
