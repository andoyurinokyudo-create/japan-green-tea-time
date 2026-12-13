import Link from 'next/link';
import { Layout, PageHead } from '../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-1?authuser=0';
const indexUrl = 'https://sites.google.com/view/yuririyiuiui/musica-1/Uuu?authuser=0';
const storyUrl = 'https://sites.google.com/view/yuririyiuiui/story?authuser=0';

export default function MusicaOne() {
  return <Layout>
    <PageHead eyebrow="Original collection · Musica 1" title="The original Japan Green Tea Time" description="The first edition: a personal introduction to Japan, music, everyday culture and the 28-title discovery journey." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">The original edition</div>
        <h2>Kokoro. Yusaburu. Music.</h2>
        <p>Musica 1 is the starting point of Japan Green Tea Time. It brings together the original brand introduction, the 28-title index and the personal story behind the project.</p>
        <a className="button" href={originalUrl} target="_blank" rel="noreferrer">Visit the original Musica 1 site ↗</a>
      </div>
      <section className="section">
        <div className="eyebrow">Explore the original structure</div>
        <div className="grid">
          <Link className="tile" href="/themes"><small>28-title index</small><h3>One day, one theme</h3><p>Explore the original 28 themes and their Japanese action words.</p><span className="textlink">Open the 28 themes →</span></Link>
          <Link className="tile" href="/story"><small>Founder story</small><h3>What brings me here</h3><p>The personal connection to Shizuoka and the perspective behind JGT.</p><span className="textlink">Read the story →</span></Link>
          <Link className="tile" href="/listen"><small>Radio & podcast</small><h3>Listen in</h3><p>The sound and music identity at the heart of Japan Green Tea Time.</p><span className="textlink">Enter the listening room →</span></Link>
        </div>
      </section>
      <section className="section">
        <div className="eyebrow">Original source pages</div>
        <h2>Keep the originals close.</h2>
        <p>The original Google Sites pages remain published and independent. Use these links to revisit the source material while exploring the redesigned collection.</p>
        <p><a className="textlink" href={indexUrl} target="_blank" rel="noreferrer">Original 28 Titles index ↗</a></p>
        <p><a className="textlink" href={storyUrl} target="_blank" rel="noreferrer">Original Story page ↗</a></p>
        <p><a className="textlink" href={originalUrl} target="_blank" rel="noreferrer">Original Musica 1 homepage ↗</a></p>
      </section>
      <p className="closing-line">Seishun wo. tomoni. <span>青春を、ともに。</span></p>
    </main>
  </Layout>;
}
