import { Layout, PageHead } from '../../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/tourism/central-japan/mt-fuji?authuser=0';

const highlights = [
  ['Fuji views & tea country', 'Look for views of Fuji-san across Shizuoka, with tea fields and the landscapes that give this region its identity. The original guide opens with the idea: where tea meets the mountains.'],
  ['Shizuoka flavours', 'Explore local green tea, seasonal strawberry picking, seafood from the coast, kuro hanpen, eel, and familiar souvenirs such as unagi pie. Try comparing Shizuoka’s tea with matcha and other Japanese green teas.'],
  ['History & heritage', 'Follow the story of Tokugawa Ieyasu and the region’s samurai history, including Kunozan Toshogu Shrine. Shrine visits, goshuin stamps, lucky charms and seasonal festivals add cultural context.'],
  ['Family-friendly discoveries', 'The source guide also points to Oshino Shinobi no Sato, a ninja-themed attraction near Mt. Fuji, plus anime-related collaborations and other family activities.'],
  ['Coast, markets & festivals', 'Explore Shimizu and its port-side food culture: fish markets, tuna, sushi and local seafood. The guide also mentions the Shimizu Tanabata Festival and local character culture.'],
];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Tourism · Central Japan" title="Fuji-san · 富士山" description="A Shizuoka-side journey through Mt. Fuji views, tea country, local food, history and family discoveries." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Shizuoka, Japan · 静岡</div>
        <h2>Where tea meets the mountains.</h2>
        <p>Mt. Fuji is more than a landmark: it is a way into the landscapes, food, history and everyday culture of central Japan. This chapter follows the Shizuoka perspective while recognising the neighbouring Yamanashi side of the mountain.</p>
        <a className="button" href={originalUrl} target="_blank" rel="noreferrer">Visit the original Fuji-san guide ↗</a>
      </div>
      <section className="section">
        <div className="eyebrow">Explore the story</div>
        <div className="grid">{highlights.map(([title, copy]) => <article className="tile" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>
      <section className="section">
        <div className="eyebrow">A regional comparison</div>
        <h2>Shizuoka and Yamanashi.</h2>
        <p className="sectionintro">The mountain spans two prefectures, and the experience changes with the viewpoint. This guide is centred on Shizuoka’s tea fields, Pacific coast and historic sites, while noting nearby Yamanashi attractions such as the Oshino area. Check the exact viewpoint, weather and transport before setting out: visibility can change quickly.</p>
      </section>
      <section className="section">
        <div className="eyebrow">Plan before you go</div>
        <h2>Views, access and the season.</h2>
        <p className="sectionintro">The original notes raise access from Tokyo, viewpoints, food, people and attractions as key themes. Use the source page for its embedded video and map references; practical routes, opening times and seasonal event dates should be checked against current official information before travel.</p>
      </section>
      <p><a className="textlink" href="/musica-2/tourism/central-japan">← Back to Central Japan</a>　<a className="textlink" href="/musica-2/tourism/central-japan/shizuoka-walking-map">Explore the Shizuoka Walking Map →</a></p>
    </main>
  </Layout>;
}
