import { Layout, PageHead } from '../../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiui/musica-2/fooddrink/drinks/coffee?authuser=0';
const sections = [["Kissaten & modern cafés","Explore the contrast between traditional Japanese coffee houses and contemporary café spaces."],["Coffee vocabulary","Learn practical words for hot and iced coffee, milk, sugar, sizes and takeaway orders."],["A café moment","Notice the atmosphere, service style and small customs that shape a Japanese café visit."]];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Food & Drink · Drinks" title="Coffee · コーヒー" description="A closer look at Japanese coffee shops, café culture and coffee vocabulary." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Original Google Sites collection</div>
        <h2>Coffee — discover the everyday culture.</h2>
        <p>Coffee is a doorway into Japan's café culture: kissaten traditions, contemporary cafés and the everyday pause of a coffee break.</p>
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
