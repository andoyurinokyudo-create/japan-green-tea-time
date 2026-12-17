import Link from 'next/link';
import { Layout, PageHead } from '../../components/Site';
import { siteData } from '../../data/site';
import ProgressSnapshot from './ProgressSnapshot';

const pathways = [
  { name: 'Beginner', japanese: '初級', jlpt: 'Indicative JLPT N5–N4', description: 'Build confidence with everyday words, clear models, essential grammar and guided speaking.' },
  { name: 'Intermediate', japanese: '中級', jlpt: 'Indicative JLPT N3–N2', description: 'Connect ideas, ask better questions, describe experiences and communicate with more independence.' },
  { name: 'Advanced', japanese: '上級', jlpt: 'Indicative JLPT N2–N1', description: 'Explore nuance, register, cultural interpretation and more sophisticated expression.' },
];

export default function LearningHub() {
  return <Layout><main>
    <PageHead eyebrow="Japan Green Tea Time · Learning room" title="One theme. One song. 28 days." description="A guided Japanese-learning journey built around listening, cultural discovery, practical language and meaningful revision." />
    <section className="section" style={{paddingTop:12}}>
      <div className="eyebrow">Choose your own pace</div>
      <h2>Three ways to learn. One shared journey.</h2>
      <p className="sectionintro">Choose Beginner, Intermediate or Advanced inside any lesson. Every level can start independently; you do not need to complete another level first.</p>
      <div className="grid">{pathways.map(path=><article className="tile" key={path.name}><small>{path.japanese} · {path.jlpt}</small><h3>{path.name}</h3><p>{path.description}</p></article>)}</div>
    </section>
    <ProgressSnapshot />
    <section className="section">
      <div className="eyebrow">The JGT learning rhythm</div><h2>Listen. Discover. Learn. Practise. Boom.</h2>
      <div className="grid">
        <article className="tile"><small>01 · Listen first</small><h3>Start with the radio</h3><p>Play the JGT podcast and enjoy the theme before studying individual words.</p></article>
        <article className="tile"><small>02 · Discover</small><h3>Find the story</h3><p>Notice a place, custom, idea or detail that makes you curious.</p></article>
        <article className="tile"><small>03 · Learn</small><h3>Build your Japanese</h3><p>Explore vocabulary, useful expressions, pronunciation and level-appropriate grammar.</p></article>
        <article className="tile"><small>04 · Practise</small><h3>Make it yours</h3><p>Try role-play, short writing, speaking prompts and knowledge checks.</p></article>
        <article className="tile"><small>05 · Return</small><h3>Remember over time</h3><p>Use the spaced-revision deck to revisit vocabulary when it is due.</p></article>
        <article className="tile"><small>06 · Boom!</small><h3>Explain what you learned</h3><p>Summarise three things you can now say, understand or explain about the theme.</p></article>
      </div>
    </section>
    <section className="section">
      <div className="tile">
        <div className="eyebrow">After Day 28 · Final checkpoint</div>
        <h2>Bring all 28 themes together.</h2>
        <p>Test your recall with a cumulative review of vocabulary and useful expressions from every theme.</p>
        <Link className="button" href="/learn/final-assessment">Take the 28-day checkpoint →</Link>
      </div>
    </section>
    <section className="section">
      <div className="section-top"><div><div className="eyebrow">Your 28-day collection</div><h2>Choose any day to begin.</h2></div><Link className="textlink" href="/themes">Original theme index →</Link></div>
      <div className="grid">{siteData.themes.map(theme=><Link className="tile" href={`/learn/${theme.day}`} key={theme.day}><small>Day {theme.day} · {theme.category}</small><h3>{theme.romanji}</h3><p>{theme.title} · {theme.japanese}</p><span className="textlink">Enter lesson →</span></Link>)}</div>
    </section>
    <section className="membership-bottom"><div className="eyebrow">A note on progress</div><h2>Learn at your own pace.</h2><p className="sectionintro" style={{margin:'0 auto'}}>Some practice notes and revision history currently stay in the browser on the device you use. Account-wide progress synchronisation and formal course certificates are still being developed.</p><Link className="button" href="/membership">Explore membership</Link></section>
  </main></Layout>;
}
