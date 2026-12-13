import Link from 'next/link';
import { Layout, PageHead } from '../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/fooddrink/food?authuser=0';

const features = [
  { title: 'Jimbocho curry', jp: '神保町カレー', copy: 'Explore Tokyo’s curry culture, from classic Japanese curry to spice-forward soup curry.' },
  { title: 'Unagi & bento', jp: 'うなぎ・弁当', copy: 'Discover grilled eel, rice dishes and the convenience and care of Japanese bento culture.' },
  { title: 'Kakigori & sweets', jp: 'かき氷・和菓子', copy: 'A sweet stop for shaved ice, seasonal treats and Japanese dessert culture.' },
  { title: 'Jiro ramen', jp: '二郎系ラーメン', copy: 'Understand the distinctive ordering vocabulary and customs associated with Jiro-style ramen.' },
  { title: 'Shizuoka seafood', jp: '静岡の海鮮', copy: 'Follow the food story toward Shimizu, Suruga Bay and the seafood culture of Shizuoka.' },
  { title: 'Izakaya & yokocho', jp: '居酒屋・横丁', copy: 'Explore informal dining streets, shared plates and the language of ordering at an izakaya.' }
];

const phrases = [
  ['食べる', 'Taberu', 'to eat'],
  ['お会計', 'Okaikei', 'the bill'],
  ['お会計お願いします', 'Okaikei onegaishimasu', 'The bill, please.'],
  ['右', 'Migi', 'right'],
  ['左', 'Hidari', 'left'],
  ['近く', 'Chikaku', 'nearby']
];

export default function FoodPage() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Food & Drink · 食べ物" title="Food. Tabemono. 食べ物。" description="A Japanese food discovery guide connecting places to eat with the language, customs and stories around the table." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Original editorial source</div>
        <h2>Food is a way into everyday Japan.</h2>
        <p>This collection brings together restaurant discoveries, regional food, sweets, ramen culture and practical Japanese for ordering and getting around.</p>
        <a className="button" href={originalUrl} target="_blank" rel="noreferrer">Visit the original Food page ↗</a>
      </div>
      <section className="section">
        <div className="eyebrow">Food stories</div>
        <div className="grid">{features.map((feature) => <article className="tile" key={feature.title}><small>{feature.jp}</small><h3>{feature.title}</h3><p>{feature.copy}</p></article>)}</div>
      </section>
      <section className="section">
        <div className="eyebrow">Japanese you can use</div>
        <h2>At the restaurant and beyond.</h2>
        <div className="grid">{phrases.map(([jp, romaji, meaning]) => <div className="tile" key={jp}><small>{romaji}</small><h3>{jp}</h3><p>{meaning}</p></div>)}</div>
      </section>
      <section className="section">
        <div className="eyebrow">More from Food & Drink</div>
        <h2>Follow your appetite.</h2>
        <div className="grid">
          <Link className="tile" href="/musica-2/fooddrink/drinks"><h3>Drinks · 飲み物</h3><p>Japanese drinks and refreshment culture.</p><span className="textlink">Explore drinks →</span></Link>
          <Link className="tile" href="/musica-2/fooddrink/drinks/coffee"><h3>Coffee · コーヒー</h3><p>Kissaten and contemporary café culture.</p><span className="textlink">Explore coffee →</span></Link>
          <Link className="tile" href="/musica-2/fooddrink/snacks"><h3>Snacks · おやつ</h3><p>Everyday snacks and seasonal treats.</p><span className="textlink">Explore snacks →</span></Link>
          <Link className="tile" href="/musica-2/fooddrink/snacks/bakery"><h3>Bakery · パン屋</h3><p>Japanese breads and bakery favourites.</p><span className="textlink">Explore bakery →</span></Link>
          <Link className="tile" href="/musica-2/fooddrink/pubs-and-bars"><h3>Pubs & Bars · 居酒屋</h3><p>Social dining and neighbourhood bars.</p><span className="textlink">Explore pubs & bars →</span></Link>
        </div>
      </section>
      <section className="section">
        <div className="eyebrow">Food culture</div>
        <h2>More than a menu.</h2>
        <p className="sectionintro">Learn about ordering, restaurant etiquette, ramen customisation, bento, ekiben, onigiri and the small everyday conventions that make eating in Japan memorable.</p>
        <div className="episodebox"><strong>Editorial note</strong><p>Restaurant names, addresses, opening hours and booking details should be checked against the original source before publication as current recommendations.</p></div>
      </section>
      <p><Link className="textlink" href="/musica-2">← Back to Musica 2</Link>　<Link className="textlink" href="/themes">Explore the 28-day journey →</Link></p>
    </main>
  </Layout>;
}
