import Link from 'next/link';
import { Layout, PageHead } from '../../components/Site';

const stages = [
  { number: '01', title: 'Explore', text: 'Try the JGT lessons that interest you. You do not need to complete all 28 themes or study every day.' },
  { number: '02', title: 'Tell us what works', text: 'Share honest feedback about clarity, usefulness, Japanese accuracy, cultural context, audio, quizzes and the overall experience.' },
  { number: '03', title: 'Help shape JGT', text: 'Your feedback will guide what gets improved before a wider launch. Critical feedback is just as welcome as praise.' },
];

const questions = [
  'Did you return to JGT because you wanted to, not because you were asked?',
  'Which lesson or activity was genuinely useful — and why?',
  'Was the Japanese accurate, clear and appropriately explained?',
  'Did the cultural stories and details add something beyond a textbook?',
  'What felt confusing, incomplete, frustrating or unnecessary?',
  'Would you pay for JGT after the trial? If yes, what would make it worth the price?',
  'If you would not pay, what would need to change?',
];

export default function Founding100Page() {
  return (
    <Layout>
      <main>
        <PageHead
          eyebrow="An invitation to help shape JGT"
          title="Founding 100 Tester Programme"
          description="One month to explore Japan Green Tea Time. Your honest feedback will help us decide what to improve, what to keep and whether JGT is genuinely useful to learners around the world."
        />

        <section className="f100-hero">
          <div className="f100-hero-copy">
            <div className="eyebrow">A research-first pilot · Proposed format</div>
            <h2>Try it. Question it.<br /><i>Help make it better.</i></h2>
            <p>We are preparing a small international pilot for up to 100 testers. The proposed trial is free for 30 days, with no payment details, no automatic renewal and no obligation to subscribe.</p>
            <div className="f100-stats">
              <div><strong>100</strong><span>tester places</span></div>
              <div><strong>30 days</strong><span>proposed trial</span></div>
              <div><strong>£0</strong><span>to take part</span></div>
            </div>
          </div>
          <div className="f100-art"><span>JGT</span><small>LANGUAGE · CULTURE · DISCOVERY</small><em>A sketch of green tea</em></div>
        </section>

        <section className="section f100-section">
          <div className="eyebrow">Why we are doing this</div>
          <h2>We want evidence, not applause.</h2>
          <p className="sectionintro">JGT is being built around 28 themes that connect practical Japanese with food, travel, music, traditions, entertainment and everyday culture. Before asking people to pay, we want to understand whether the experience is worth their time — and what would make it better.</p>
          <div className="f100-callout"><strong>Honest feedback is the product of this pilot.</strong><p>You do not need to like everything. Please tell us what you skipped, what you did not understand, what felt valuable and what would make you leave.</p></div>
        </section>

        <section className="section f100-section">
          <div className="eyebrow">How the month works</div>
          <h2>A simple, useful trial.</h2>
          <div className="f100-steps">
            {stages.map((stage) => <article key={stage.number}><span>{stage.number}</span><h3>{stage.title}</h3><p>{stage.text}</p></article>)}
          </div>
        </section>

        <section className="section f100-section">
          <div className="eyebrow">What we would like to learn</div>
          <h2>Questions that matter.</h2>
          <p className="sectionintro">We will ask for specific examples rather than a simple star rating. The most useful feedback is candid, detailed and connected to something you actually tried.</p>
          <ul className="f100-questions">{questions.map((question) => <li key={question}>{question}</li>)}</ul>
        </section>

        <section className="section f100-section">
          <div className="eyebrow">Who should take part?</div>
          <h2>Curious learners, honest testers.</h2>
          <div className="f100-audience">
            <article><h3>New to Japanese</h3><p>Tell us whether the explanations make Japanese feel approachable and practical.</p></article>
            <article><h3>Returning learners</h3><p>Tell us whether JGT helps you build confidence and remember what you learn.</p></article>
            <article><h3>Culture enthusiasts</h3><p>Tell us whether the stories, references and niche details make you want to explore further.</p></article>
            <article><h3>Experienced speakers</h3><p>Help us spot unnatural Japanese, weak explanations and cultural inaccuracies.</p></article>
          </div>
        </section>

        <section className="section f100-section">
          <div className="eyebrow">Choose your Japanese level</div>
          <h2>You know your starting point best.</h2>
          <p className="sectionintro">When applications open, each tester will choose the level they want to explore. You do not need a certificate or placement test. Choose the level that feels right today — you can ask to change it during the trial if it feels too easy or too challenging.</p>
          <div className="f100-audience f100-levels">
            <article><h3>Beginner</h3><p>For people starting Japanese or building confidence with essential words, phrases and everyday situations.</p></article>
            <article><h3>Intermediate</h3><p>For learners who know the basics and want to communicate more naturally and understand more complex language.</p></article>
            <article><h3>Advanced</h3><p>For confident learners who want to explore nuance, context, richer vocabulary and sophisticated expression.</p></article>
          </div>
          <p className="f100-note">The level you select is your preferred learning pathway, not a judgement of your ability. The pilot will also gather feedback about whether the level feels appropriately challenging.</p>
        </section>

        <section className="section f100-section">
          <div className="eyebrow">Our promise to testers</div>
          <h2>No pressure. No hidden charge.</h2>
          <ul className="f100-questions">
            <li>The proposed pilot is free for 30 days.</li>
            <li>No payment card or automatic paid renewal is intended.</li>
            <li>Taking part does not require a positive review or public endorsement.</li>
            <li>Feedback may be used to improve JGT; personal comments will not be published with your name without your permission.</li>
            <li>At the end, you can decide whether JGT is for you. There is no obligation to buy.</li>
          </ul>
          <p className="f100-note">This page explains the proposed programme. Applications, tester accounts, feedback collection and trial access have not yet been opened. We will publish the participation details and privacy information before inviting applications.</p>
        </section>

        <section className="membership-bottom f100-bottom">
          <div className="eyebrow">Japan Green Tea Time · By Yurino</div>
          <h2>Help us make JGT<br /><i>worth coming back to.</i></h2>
          <p className="sectionintro">One month of exploration can help shape a much better learning experience for the people who come after you.</p>
          <Link className="button" href="/about">Discover the story behind JGT</Link>
          <p className="f100-note">Interested in the programme? Please check back here for the application opening announcement.</p>
        </section>
      </main>
    </Layout>
  );
}
