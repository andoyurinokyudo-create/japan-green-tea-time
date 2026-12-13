import { Layout, PageHead } from '../../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/tourism/central-japan/shizuoka-walking-map?authuser=0';
const sections = [["Walk at your own pace","Use the original map as the source for route details, landmarks and points of interest."],["Look out for local character","Connect the city's everyday streets with its food, history, shops and cultural spots."],["Plan before setting out","Check route distance, access, opening hours and transport details against current local information before travelling."]];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Tourism · Central Japan" title="Shizuoka Walking Map · 静岡散策マップ" description="A walking-map companion for discovering Shizuoka on foot." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Original Google Sites collection</div>
        <h2>Shizuoka Walking Map — discover the region.</h2>
        <p>A practical starting point for exploring Shizuoka at street level: neighbourhoods, landmarks, local food, viewpoints and the small discoveries that make a walk memorable.</p>
        <a className="button" href={originalUrl} target="_blank" rel="noreferrer">Visit the original page ↗</a>
      </div>
      <section className="section">
        <div className="eyebrow">Explore the region</div>
        <div className="grid">{sections.map(([title, copy]) => <article className="tile" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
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
