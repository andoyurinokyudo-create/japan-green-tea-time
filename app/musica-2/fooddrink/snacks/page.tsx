import { Layout, PageHead } from '../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/fooddrink/snacks?authuser=0';
const sections = [["Everyday snacks","Explore the sweet and savoury snacks found in shops, stations and neighbourhoods."],["Seasonal & regional treats","Discover how flavours and packaging reflect seasons, places and limited editions."],["Snack-time Japanese","Practise useful phrases for finding, choosing and paying for a snack."]];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Food & Drink" title="Snacks · おやつ" description="Japanese snack culture, everyday treats and the small pleasures between meals." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Original Google Sites collection</div>
        <h2>Snacks — discover the everyday culture.</h2>
        <p>From convenience-store favourites to regional treats, snacks reveal a playful and seasonal side of Japanese food culture.</p>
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
