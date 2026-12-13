import { Layout, PageHead } from '../../../../components/Site';

const originalUrl = 'https://sites.google.com/view/yuririyiuiui/musica-2/culture/kanji?authuser=0';

const themes = [
  ['Radicals · 部首', 'Learn how kanji components can offer clues to meaning and help you recognise patterns across characters.'],
  ['Stroke order · 書き順', 'Understand the conventions behind stroke order and practise writing characters clearly and consistently.'],
  ['Readings · 音読み・訓読み', 'Explore on-yomi and kun-yomi, and why a single kanji can be read in different ways depending on the word.'],
  ['Compounds · 熟語', 'Build vocabulary by seeing how kanji combine to form words used in everyday Japanese, signs, menus and media.'],
  ['Context & memory', 'Connect characters with their meanings, pronunciation and real-life usage rather than memorising isolated shapes alone.'],
];

export default function Page() {
  return <Layout>
    <PageHead eyebrow="Musica 2 · Culture · Japanese language" title="Kanji · 漢字" description="Explore the structure, readings and everyday use of Japanese kanji." />
    <main className="content">
      <div className="episodebox">
        <div className="eyebrow">Japanese writing · 日本語の文字</div>
        <h2>See the story inside each character.</h2>
        <p>Kanji are characters used in Japanese writing, alongside hiragana and katakana. Learning their components, readings and context helps make written Japanese more approachable—from station signs and menus to books and everyday messages.</p>
        <a className="button" href={originalUrl} target="_blank" rel="noreferrer">Visit the original Kanji page ↗</a>
      </div>
      <section className="section">
        <div className="eyebrow">Explore kanji</div>
        <div className="grid">{themes.map(([title, copy]) => <article className="tile" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>
      <section className="section">
        <div className="eyebrow">A practical learning approach</div>
        <h2>Character → word → real situation.</h2>
        <p className="sectionintro">A useful study sequence is to recognise a character, learn common words containing it, listen to those words in context and then practise reading or writing them. The complete lesson can add the original examples, visuals and exercises from the source page.</p>
      </section>
      <p><a className="textlink" href="/musica-2">← Back to Musica 2</a></p>
    </main>
  </Layout>;
}
