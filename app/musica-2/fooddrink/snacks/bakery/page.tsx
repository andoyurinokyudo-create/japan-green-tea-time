import { Layout, PageHead } from '../../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/fooddrink/snacks/bakery?authuser=0';
const sections = [["Japanese bakery favourites","Discover anpan, melon pan, curry pan, shokupan and the variety of breads found in Japan."],["Bakery culture","Explore bakery displays, trays, tongs and the self-service shopping experience."],["Useful phrases","Learn how to ask for a recommendation, confirm quantity and request takeaway."]];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Food & Drink · Snacks" title="Bakery · パン屋" description="Japanese bakeries, familiar breads and distinctly Japanese bakery favourites." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Original Google Sites collection</div>
        <h2>Bakery — discover the everyday culture.</h2>
        <p>Japanese bakery culture brings together French-inspired technique, local tastes and creative everyday breads.</p>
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
