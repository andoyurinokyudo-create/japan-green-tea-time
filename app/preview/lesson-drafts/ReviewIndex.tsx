import Link from 'next/link';
import { Layout, PageHead } from '../../../components/Site';
import { siteData } from '../../../data/site';

export default function ReviewIndex() {
  return <Layout><main className="member-page">
    <PageHead eyebrow="Private content review · Preview only" title="JGT lesson draft library." description="A private review space for the first editorial drafts. These pages are not approved member lessons and must not be published as finished course content." />
    <section className="member-panel" style={{borderLeft:'4px solid #b7791f'}}>
      <span className="member-kicker">DRAFT CONTENT — NOT FOR MEMBERS</span>
      <h2>Review before release</h2>
      <p>Each draft needs a comparison against the original Google Sites material, confirmation of the correct podcast episode and media links, and your approval. Nothing in this review area changes the paid member learning pages.</p>
    </section>
    <section className="member-panel"><span className="member-kicker">SUPPLEMENTARY CONTENT</span><h2>Side episodes & media index</h2><p>Review the owner-supplied supplementary videos and their cross-links without changing the 28-day programme.</p><Link className="member-inline-link" href="/preview/lesson-drafts/supplementary">Review supplementary episodes →</Link></section>\n    <div className="dashboard-grid">{siteData.themes.map(theme=><article className="member-panel dashboard-card" key={theme.day}>
      <span className="member-kicker">DAY {theme.day} / 28</span>
      <h3>{theme.title}</h3><p>{theme.romanji} · {theme.japanese}</p>
      <Link className="member-inline-link" href={`/preview/lesson-drafts/${theme.day}`}>Review draft →</Link>
    </article>)}</div>
    <p><Link className="member-inline-link" href="/learn">Return to member learning</Link></p>
  </main></Layout>;
}
