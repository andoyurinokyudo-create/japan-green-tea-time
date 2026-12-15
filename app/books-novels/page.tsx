import Link from 'next/link';
import { Layout, PageHead } from '../../components/Site';

const vocabulary = [
  { jp: '小説', reading: 'しょうせつ · shōsetsu', meaning: 'novel' },
  { jp: '作家', reading: 'さっか · sakka', meaning: 'writer / author' },
  { jp: '読書', reading: 'どくしょ · dokusho', meaning: 'reading (as an activity)' },
  { jp: '推理小説', reading: 'すいりしょうせつ · suiri shōsetsu', meaning: 'mystery / detective novel' },
  { jp: '俳句', reading: 'はいく · haiku', meaning: 'haiku' },
  { jp: '短歌', reading: 'たんか · tanka', meaning: '31-mora short poem' },
];

export default function BooksAndNovels() {
  return (
    <Layout>
      <main>
        <PageHead
          eyebrow="JGT Culture Library · 本と文学"
          title="Books, novels & poetry."
          description="A standalone reading journey through modern Japanese fiction, mystery, haiku and classical poetry. This feature sits alongside the original 28-day programme; it does not replace or renumber any day."
        />

        <section className="section">
          <div className="eyebrow">01 · Modern Japanese fiction</div>
          <h2>Stories that travel beyond Japan.</h2>
          <p className="sectionintro">Japanese novels offer many ways into contemporary life: memory, identity, family, place, suspense and the small details of everyday experience. Read in Japanese, in translation, or side by side.</p>
          <div className="grid">
            <article className="tile">
              <small>村上春樹 · Haruki Murakami</small>
              <h3>Atmosphere, memory & the surreal</h3>
              <p>Explore the distinctive blend of ordinary routines, music, solitude and the unexpected found in works such as <i>Norwegian Wood</i> and <i>Kafka on the Shore</i>.</p>
              <p><strong>Reading lens:</strong> notice how setting, music and recurring images shape a narrator's inner world.</p>
            </article>
            <article className="tile">
              <small>東野圭吾 · Keigo Higashino</small>
              <h3>Mystery, motive & human choices</h3>
              <p>Higashino's fiction is a rewarding entry into Japanese mystery writing, including <i>The Devotion of Suspect X</i>.</p>
              <p><strong>Reading lens:</strong> track clues, point of view and the difference between what a character says and what they know.</p>
            </article>
          </div>
        </section>

        <section className="section">
          <div className="eyebrow">02 · Short forms of poetry</div>
          <h2>A small poem can hold a whole season.</h2>
          <div className="grid">
            <article className="tile">
              <small>俳句 · Haiku</small>
              <h3>Seasons, stillness & a moment</h3>
              <p>Haiku is commonly taught through a 5–7–5 pattern of Japanese morae. A seasonal reference, or <i>kigo</i> (季語), often places the poem in a particular time of year.</p>
              <p>Meet the tradition through Matsuo Bashō, Kobayashi Issa and Yosa Buson. Remember that morae are not the same as English syllables.</p>
            </article>
            <article className="tile">
              <small>短歌 · Tanka</small>
              <h3>A longer breath</h3>
              <p>Tanka traditionally follows a 5–7–5–7–7 mora pattern. Its additional lines create room for a shift in feeling, reflection or response.</p>
              <p>Compare how a short image can open into a more personal thought.</p>
            </article>
          </div>
        </section>

        <section className="section">
          <div className="eyebrow">03 · Classical poetry & play</div>
          <h2>Hyakunin Isshu: poetry you can play.</h2>
          <p className="sectionintro">百人一首 (Hyakunin Isshu) is a celebrated anthology of one hundred poems by one hundred poets, traditionally associated with Fujiwara no Teika's compilation. The poems also form the basis of uta-garuta, a fast-paced card game that brings listening, memory and literary knowledge together.</p>
          <div className="tile">
            <small>Connected JGT theme · Day 25</small>
            <h3>Games & Traditional Poetry</h3>
            <p>Continue the poetry-and-play connection in the original 28-day programme. Day 25 remains in its original position.</p>
            <Link className="textlink" href="/learn/25">Go to Day 25 — Games & Traditional Poetry →</Link>
          </div>
        </section>

        <section className="section">
          <div className="eyebrow">04 · Read Japanese at your level</div>
          <h2>One text. Three ways to learn.</h2>
          <div className="grid">
            <article className="tile"><small>Beginner</small><h3>Notice the building blocks.</h3><p>Start with a book cover, title, author biography or short description. Identify names, places, familiar kanji and useful particles.</p></article>
            <article className="tile"><small>Intermediate</small><h3>Follow the story.</h3><p>Summarise a scene in your own words. Collect expressions for emotion, sequence, contrast and character relationships.</p></article>
            <article className="tile"><small>Advanced</small><h3>Read between the lines.</h3><p>Compare narrative voice, register, ambiguity and translation choices. Support your interpretation with details from the text.</p></article>
          </div>
        </section>

        <section className="section">
          <div className="eyebrow">Useful words · 読書の日本語</div>
          <h2>Your literary vocabulary.</h2>
          <div className="grid">
            {vocabulary.map((item) => <article className="tile" key={item.jp}><h3>{item.jp}</h3><p>{item.reading}</p><small>{item.meaning}</small></article>)}
          </div>
          <div className="notice" style={{marginTop:24}}>Try this: choose one Japanese book or poem, write down three unfamiliar expressions, and describe the atmosphere in one Japanese sentence. You can read in translation first, then return to a short passage in Japanese.</div>
        </section>

        <section className="membership-bottom">
          <div className="eyebrow">Continue your JGT journey</div>
          <h2>Read a little. Discover a lot.</h2>
          <p className="sectionintro" style={{margin:'0 auto'}}>Explore the culture library or return to the original 28 themes.</p>
          <div className="hero-actions">
            <Link className="button" href="/discoveries">Back to Discover Japan</Link>
            <Link className="button light" href="/themes">Explore all 28 themes</Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
