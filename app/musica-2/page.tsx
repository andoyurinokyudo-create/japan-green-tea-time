import Link from 'next/link';
import { Layout, PageHead } from '../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2?authuser=0';

const topics = [
  { title: 'Heisei Retro', jp: '平成レトロ', copy: 'A look back at the visual language, trends and nostalgia of the Heisei era.' },
  { title: 'Gyaru culture', jp: '平成ギャル', copy: 'Street style, self-expression and the influence of gyaru fashion.' },
  { title: 'Harajuku & Omotesando', jp: '原宿・表参道', copy: 'Tokyo streets as places where fashion, identity and youth culture meet.' },
  { title: 'Shibuya 109 & Purikura', jp: '渋谷109・プリクラ', copy: 'A snapshot of shopping, friendship and the playful side of Japanese pop culture.' },
  { title: 'Vintage & Furugi', jp: '古着', copy: 'Second-hand fashion, vintage discovery and the stories carried by clothing.' },
  { title: 'Tokyo × London', jp: '東京 × ロンドン', copy: 'A cross-cultural lens on vintage districts, music, fashion and city life.' }
];

export default function MusicaTwo() {
  return <Layout>
    <PageHead eyebrow="Original collection · Musica 2" title="Heisei Retro. Y2K. Tokyo × London." description="A culture and style collection exploring Japanese youth culture, fashion, music and vintage discovery." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Musica 02 · The second edition</div>
        <h2>平成レトロ meets London vintage.</h2>
        <p>Musica 2 sits alongside the 28-day core journey as a separate editorial collection. Its focus is the atmosphere of Heisei-era Japan, Y2K style and the connections between Tokyo and London.</p>
        <a className="button" href={originalUrl} target="_blank" rel="noreferrer">Visit the original Musica 2 site ↗</a>
      </div>
      <section className="section">
        <div className="eyebrow">Explore the collection</div>
        <div className="grid">{topics.map((topic) => <article className="tile" key={topic.title}><small>{topic.jp}</small><h3>{topic.title}</h3><p>{topic.copy}</p></article>)}</div>
      </section>
      <section className="section feature-pair">
        <div className="feature-panel"><div className="eyebrow">Food & Drink</div><h2>Eat your way through Japan.</h2><p className="sectionintro">Restaurant culture, regional food, Japanese food vocabulary and the rituals around ordering and eating.</p><Link className="button" href="/musica-2/fooddrink/food">Explore Food & Drink →</Link></div>
        <div className="feature-panel"><div className="eyebrow">Original source</div><h2>Keep the first edition.</h2><p className="sectionintro">The original Musica 2 Google Site remains available as the source archive.</p><a className="textlink" href={originalUrl} target="_blank" rel="noreferrer">Open original Musica 2 ↗</a></div>
      </section>
    </main>
  </Layout>;
}
