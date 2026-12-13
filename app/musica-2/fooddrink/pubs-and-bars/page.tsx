import { Layout, PageHead } from '../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/fooddrink/pubs-and-bars?authuser=0';
const sections = [["Izakaya culture","Understand shared plates, group dining and the rhythm of an evening at an izakaya."],["Yokocho & neighbourhood bars","Discover compact drinking alleys and the character of local bars."],["Etiquette & ordering","Learn useful expressions and common customs for ordering, sharing and settling the bill."]];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Food & Drink" title="Pubs & Bars · 居酒屋・バー" description="Japanese izakaya, pubs and bars: social dining, drinks and useful language." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Original Google Sites collection</div>
        <h2>Pubs & Bars — discover the everyday culture.</h2>
        <p>Explore the social side of eating and drinking in Japan, from lively izakaya to intimate bars and neighbourhood drinking streets.</p>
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
