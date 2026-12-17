import Link from 'next/link';
import {Layout,PageHead} from '../../components/Site';
import {siteData} from '../../data/site';

export default function Themes(){
  return <Layout>
    <PageHead eyebrow="musica-1 · original index" title="28 Titles" description="It is different. One day, one theme. Explore the original 28-day journey and its extra subjects."/>
    <p className="index-note">Kinensubeki syokai no podcast wa… A first collection of Japanese themes, everyday discoveries and music. Not here for study. It’s for fun.</p>
    <div className="hero-actions"><Link className="button" href="/learn">Enter the guided learning room</Link><Link className="button light" href="/membership">Explore membership</Link></div>
    {siteData.categories.map(category => <section className="section" key={category}>
      <div className="eyebrow">{category}</div>
      <div className="grid">
        {siteData.themes.filter(t=>t.category===category).map(t=><Link className="tile" href={`/episodes/${t.day}`} key={t.day}>
          <small>Day {t.day}</small><h3>{t.romanji}</h3><p>{t.title} · {t.japanese}</p><p>{t.action_jp} / {t.action_romaji}</p>
        </Link>)}
        {siteData.additional.filter(x=>x.category===category).map(x=><div className="tile" key={x.title}>
          <small>Extra theme</small><h3>{x.title}</h3><p>{x.japanese}</p><p>{x.action}</p>
        </div>)}
      </div>
    </section>)}
    <section className="section"><div className="eyebrow">+α</div><h2>Hatsumei · Inspiration</h2><p className="sectionintro">Kangaeru — a little extra space for ideas and inspiration.</p></section>
    <p className="closing-line">Seishun wo. tomoni. <span>青春を、ともに。</span></p>
  </Layout>
}
