import { Layout, PageHead } from '../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/fooddrink/drinks?authuser=0';
const sections = [["Everyday drinks","Explore the drinks that appear in daily Japanese life, from tea and soft drinks to seasonal favourites."],["Tea culture","Discover the role of Japanese tea and the different ways it is enjoyed."],["Order with confidence","Build useful vocabulary for choosing a drink, specifying size and asking for it to go."]];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Food & Drink" title="Drinks · Nomimono · 飲み物" description="Discover Japanese drinks, everyday refreshment, café culture and the language around ordering." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Original Google Sites collection</div>
        <h2>Drinks — discover the everyday culture.</h2>
        <p>From everyday drinks to the small rituals of a café stop, this collection explores what Japan drinks and how to order with confidence.</p>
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
