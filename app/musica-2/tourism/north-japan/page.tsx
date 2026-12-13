import { Layout, PageHead } from '../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/tourism/north-japan?authuser=0';
const sections = [["Hokkaido","Explore the northern island's landscapes, seasonal food, outdoor experiences and distinctive regional character."],["Tohoku","Discover six prefectures, hot springs, festivals, coastlines and the quieter rhythms of northern Honshu."],["Seasonal journeys","Follow the changing seasons through snow country, spring blossoms, summer festivals and autumn colours."]];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Tourism" title="North Japan · 北日本" description="Explore northern Japan through its regional landscapes, seasons, food and local culture." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Original Google Sites collection</div>
        <h2>North Japan — discover the region.</h2>
        <p>A regional journey through northern Japan, with room for stories from Hokkaido and Tohoku: wide-open landscapes, seasonal experiences, local food and distinctive communities.</p>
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
