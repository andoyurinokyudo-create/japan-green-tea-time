import Link from 'next/link';
import { Layout, PageHead } from '../../components/Site';

const benefits = [
  'All 28 Japanese learning themes',
  'Four guided learning levels, from Foundation to Advanced',
  'Yurino and native-speaker audio',
  'Listening, speaking, vocabulary and grammar practice',
  'Interactive quizzes with detailed explanations',
  'Learning progress and revision tools',
  'Japanese learning workbooks',
  'Japanese culture and travel guides, including music, books and regional discoveries',
  'New lessons and discoveries as JGT grows',
];

export default function Membership() {
  return (
    <Layout>
      <main>
        <PageHead
          eyebrow="Learn with JGT · Membership"
          title="A little more Japan, every day."
          description="A thoughtful Japanese learning membership shaped by language, music, food, travel and the culture of everyday Japan. Learn at your own pace, wherever you are."
        />
        <section className="membership-intro">
          <div>
            <div className="eyebrow">The complete JGT experience</div>
            <h2>Learn Japanese.<br /><i>Discover the culture.</i></h2>
            <p>Move beyond memorising words. Build practical Japanese through original JGT themes, authentic stories, audio and carefully structured practice.</p>
            <Link className="button" href="/themes">Explore the 28 themes</Link>
          </div>
          <div className="membership-mark" aria-label="Japan Green Tea Time membership">
            <span>JGT</span>
            <small>LANGUAGE · CULTURE · DISCOVERY</small>
          </div>
        </section>

        <section className="section membership-pricing">
          <div className="eyebrow">Choose your membership</div>
          <h2>One complete learning experience.</h2>
          <p className="sectionintro">Choose the rhythm that works for you. Both plans include the same full membership experience. Choose monthly flexibility or make a single lifetime payment.</p>
          <div className="pricing-grid">
            <article className="price-card">
              <div className="eyebrow">Monthly</div>
              <div className="price">£50 <span>/ month</span></div>
              <p>Full JGT access, billed monthly. Cancel any time; access continues until the end of your paid billing period.</p>
              <div className="price-note">All 28 themes, learning resources, audio and culture library.</div>
              <a className="button" href="https://buy.stripe.com/3cI7sN8bO6H7aEu5ncaZi0e" target="_blank" rel="noreferrer">Join monthly · £50</a>
            </article>
            <article className="price-card price-card-featured">
              <div className="price-ribbon">Best value</div>
              <div className="eyebrow">Lifetime</div>
              <div className="price">£300 <span>/ once</span></div>
              <p>One payment for ongoing access to the complete JGT membership.</p>
              <div className="price-note">The same full membership benefits, without recurring billing.</div>
              <a className="button" href="https://buy.stripe.com/bJe6oJeAc6H713UaHwaZi0c" target="_blank" rel="noreferrer">Get lifetime access · £300</a>
            </article>
          </div>
          <p className="pricing-footnote">Prices are shown in GBP. Checkout is processed securely by Stripe. Membership access and account setup instructions are provided after successful payment.</p>
        </section>

        <section className="section membership-includes">
          <div className="eyebrow">Included in every membership</div>
          <h2>Your complete JGT library.</h2>
          <div className="benefit-grid">
            {benefits.map((benefit, index) => (
              <div className="benefit" key={benefit}><span>{String(index + 1).padStart(2, '0')}</span><p>{benefit}</p></div>
            ))}
          </div>
        </section>

        <section className="section membership-levels">
          <div className="eyebrow">A path for every learner</div>
          <h2>Start where you are.</h2>
          <div className="level-grid">
            <div><span>01</span><h3>Foundation</h3><p>Build confidence with the essentials.</p></div>
            <div><span>02</span><h3>Elementary</h3><p>Develop practical everyday Japanese.</p></div>
            <div><span>03</span><h3>Intermediate</h3><p>Express more complex thoughts naturally.</p></div>
            <div><span>04</span><h3>Advanced</h3><p>Refine fluency, nuance and understanding.</p></div>
          </div>
          <p className="pricing-footnote">Learning pathways are designed to support practical communication and JLPT preparation. JGT is an independent learning resource and is not an official JLPT provider.</p>
        </section>
        <section className="membership-bottom">
          <div className="eyebrow">Your Japanese journey begins here</div>
          <h2>Learn a language.<br /><i>Feel a culture.</i></h2>
          <Link className="button" href="/themes">Discover the 28 themes</Link>
        </section>
      </main>
    </Layout>
  );
}
