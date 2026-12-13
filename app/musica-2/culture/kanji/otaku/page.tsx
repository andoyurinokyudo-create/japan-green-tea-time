import { Layout, PageHead } from '../../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/culture/kanji/otaku?authuser=0';

const themes = [
  ['What does otaku mean? · オタク', 'Explore how the word otaku is used in contemporary Japanese, including its changing connotations and the way people may use it to describe their interests or communities.'],
  ['Anime & manga · アニメ・漫画', 'Discover the language of anime and manga fandom: genres, adaptations, characters, creators and the vocabulary fans use when discussing their favourite works.'],
  ['Games & fandom · ゲーム', 'Explore gaming culture, fan communities, events, merchandise and the specialist vocabulary that connects players.'],
  ['Fan culture & collecting · 推し活', 'Learn about collecting, merchandise, events and 推し活 (supporting a favourite performer, character or creator), while recognising that fan practices vary widely.'],
  ['Respectful conversation · 会話', 'Practise talking about interests naturally: asking what someone likes, explaining a favourite series and sharing recommendations without assuming every fan has the same experience.'],
];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Culture · Kanji collection" title="Otaku Culture · オタク文化" description="Explore Japanese fandom, anime, manga, games and the language of shared interests." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Pop culture · ポップカルチャー</div>
        <h2>Interests become culture.</h2>
        <p>Otaku culture covers a wide range of interests and communities, from anime and manga to games, collecting and creative fan activities. The word itself has a history and different shades of meaning, so context matters when using it.</p>
        <a className="button" href={originalUrl} target="_blank" rel="noreferrer">Visit the original Otaku page ↗</a>
      </div>
      <section className="section">
        <div className="eyebrow">Explore the culture</div>
        <div className="grid">{themes.map(([title, copy]) => <article className="tile" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>
      <section className="section">
        <div className="eyebrow">Japanese in context</div>
        <h2>Talk about what you love.</h2>
        <p className="sectionintro">A complete learning chapter can connect fandom vocabulary with natural conversation, reading practice and cultural context. It should also distinguish between the original meaning and the ways the term is used today, rather than reducing otaku to a single stereotype.</p>
      </section>
      <p><a className="textlink" href="/musica-2/culture/kanji">← Back to Kanji · 漢字</a>　<a className="textlink" href="/musica-2">Musica 2 home →</a></p>
    </main>
  </Layout>;
}
