import Link from 'next/link';
import { Layout, PageHead } from '../../components/Site';

const plans = [
  { name: 'Beginner', price: '£20', period: '/ month', description: 'Build a confident foundation in practical Japanese.', access: 'All 28 themes at Beginner level', detail: 'Build essential vocabulary, useful expressions and everyday confidence.' },
  { name: 'Intermediate', price: '£20', period: '/ month', description: 'Develop more natural, flexible communication.', access: 'All 28 themes at Intermediate level', detail: 'Develop language, listening and communication skills across all themes.' },
  { name: 'Advanced', price: '£20', period: '/ month', description: 'Refine nuance, expression and cultural understanding.', access: 'All 28 themes at Advanced level', detail: 'Explore sophisticated language and a richer understanding of context.' },
  { name: 'Complete', price: '£50', period: '/ month', description: 'The full JGT learning journey in one membership.', access: 'All 28 themes across Beginner, Intermediate and Advanced', detail: 'Move between all three learning levels at your own pace.', featured: true },
  { name: 'Lifetime', price: '£300', period: ' one-time', description: 'A single payment for permanent access to the complete JGT programme.', access: 'All 28 themes across all three learning levels', detail: 'No recurring subscription. Your access does not expire.' },
];

const benefits = [
  'All 28 Japanese learning themes',
  'Three guided learning levels, from Beginner to Advanced',
  'Japanese listening and pronunciation practice',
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
            <p className="sample-entry-link"><Link className="textlink" href="/sample/food">Try a free Japanese lesson sample →</Link></p>
          </div>
          <div className="membership-mark" aria-label="Japan Green Tea Time membership">
            <span>JGT</span>
            <small>LANGUAGE · CULTURE · DISCOVERY</small>
          </div>
        </section>

        <section className="section membership-pricing" id="plans">
          <div className="eyebrow">Choose your membership</div>
          <h2>One complete learning experience.</h2>
          <p className="sectionintro">Each membership follows the same original 28-theme programme. Choose one learning level, bring all three levels together, or make a one-time lifetime purchase.</p>
          <div className="pricing-grid">
            {plans.map((plan) => (
              <article className={plan.featured ? 'price-card price-card-featured' : 'price-card'} key={plan.name}>
                {plan.featured && <div className="price-ribbon">Complete access</div>}
                <div className="eyebrow">{plan.name}</div>
                <div className="price">{plan.price} <span>{plan.period}</span></div>
                <p>{plan.description}</p>
                <div className="price-note">{plan.access}. {plan.detail}</div>
                <Link className="button" href={`/register?plan=${plan.name.toLowerCase()}`}>Choose {plan.name}</Link>
              </article>
            ))}
          </div>
          <p className="pricing-footnote">Beginner, Intermediate and Advanced are £20/month each. Complete is £50/month. Lifetime is £300 paid once, with no recurring billing. Checkout is not yet activated and no payment will be taken.</p>
        </section>

        <section className="section membership-includes">
          <div className="eyebrow">Included in every membership</div>
          <h2>Your complete JGT library.</h2>
          <div className="benefit-grid">
            {benefits.map((benefit, index) => (
              <div className="benefit" key={benefit}><span>{String(index + 1).padStart(2, '0')}</span><p>{benefit}</p></div>
            ))}
          </div>
          <p className="pricing-footnote">Current lessons use original JGT podcast/video materials and device-based Japanese text-to-speech where supported. Separate studio recordings by Yurino and a native speaker are not yet embedded in the lesson library.</p>
        </section>

        <section className="section membership-levels">
          <div className="eyebrow">A path for every learner</div>
          <h2>Start where you are.</h2>
          <div className="level-grid">
            <div><span>01</span><h3>Beginner</h3><p>Build confidence with essential vocabulary and everyday expressions.</p></div>
            <div><span>02</span><h3>Intermediate</h3><p>Develop practical communication and express more complex thoughts.</p></div>
            <div><span>03</span><h3>Advanced</h3><p>Refine fluency, nuance and understanding of context.</p></div>
            <div><span>04</span><h3>Complete membership</h3><p>Explore all three learning levels across the full 28-theme programme.</p></div>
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
