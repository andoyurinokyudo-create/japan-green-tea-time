import { Layout, PageHead } from '../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/tourism/central-japan?authuser=0';
const sections = [["Shizuoka","Explore tea fields, Mt. Fuji views, the Izu Peninsula, Suruga Bay and local towns."],["The Japanese Alps","Discover mountain scenery, traditional villages, walking routes and seasonal outdoor experiences."],["Historic routes & regional culture","Explore old post towns, local crafts, food traditions and journeys between the Pacific coast and inland regions."]];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Tourism" title="Central Japan · 中部地方" description="Discover central Japan, from the Japanese Alps and historic towns to Shizuoka's tea country and coast." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Original Google Sites collection</div>
        <h2>Central Japan — discover the region.</h2>
        <p>Central Japan connects mountain landscapes, historic post towns, craft traditions, regional food and the Pacific coast. Shizuoka is one of the places at the heart of this collection.</p>
        <a className="button" href={originalUrl} target="_blank" rel="noreferrer">Visit the original page ↗</a>
      </div>
      <section className="section">
        <div className="eyebrow">Explore the region</div>
        <div className="grid">{sections.map(([title, copy]) => <article className="tile" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div><p><a className="textlink" href="/musica-2/tourism/central-japan/mt-fuji">Explore Fuji-san · 富士山 →</a></p>
      </section>
      <section className="section">
        <div className="eyebrow">Travel with context</div>
        <h2>Places, people and local stories.</h2>
        <p className="sectionintro">This redesigned guide will bring together the original material with practical route information, cultural context and carefully checked travel details. The original Google Sites page remains available through the source link above.</p>
      </section>
      <p><a className="textlink" href="/musica-2/tourism/nationwide">← Back to Nationwide Japan</a>　<a className="textlink" href="/musica-2">Musica 2 home →</a></p>
    </main>
  </Layout>;
}
