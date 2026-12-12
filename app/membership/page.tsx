import Link from 'next/link';
import { Layout, PageHead } from '../../components/Site';

const plans = [
  { name: 'Beginner', price: '£20', description: 'Build a confident foundation in practical Japanese.', access: 'All 28 themes at Beginner level', detail: 'Build essential vocabulary, useful expressions and everyday confidence.' },
  { name: 'Intermediate', price: '£20', description: 'Develop more natural, flexible communication.', access: 'All 28 themes at Intermediate level', detail: 'Develop language, listening and communication skills across all themes.' },
  { name: 'Advanced', price: '£20', description: 'Refine nuance, expression and cultural understanding.', access: 'All 28 themes at Advanced level', detail: 'Explore sophisticated language and a richer understanding of context.' },
  { name: 'Complete', price: '£50', description: 'The full JGT learning journey in one membership.', access: 'All 28 themes across all three levels', detail: 'Move between Beginner, Intermediate and Advanced.', featured: true },
];

const included = [
  'The original 28-theme Japanese learning programme',
  'Level-specific learning depth for the same theme sequence',
  'Yurino and native-speaker audio as lessons become available',
  'Vocabulary, grammar, listening, speaking and reading practice',
  'Quizzes, revision activities and learning progress tools as they are released',
  'Japanese culture, music, books, food and travel discoveries',
];

export default function Membership() {
  return (
    <Layout>
      <main>
        <PageHead eyebrow="Learn with JGT · Membership" title="A little more Japan, every day." description="A thoughtful Japanese learning membership shaped by language, music, food, travel and the culture of everyday Japan. Learn at your own pace, wherever you are." />
        <section className="membership-intro">
          <div>
            <div className="eyebrow">The complete JGT experience</div>
            <h2>Learn Japanese.<br /><i>Discover the culture.</i></h2>
            <p>Move beyond memorising words. Build practical Japanese through the original 28 JGT themes, authentic stories, audio and carefully structured practice.</p>
            <Link className="button" href="/themes">Explore the 28 themes</Link>
          </div>
          <div className="membership-mark" aria-label="Japan Green Tea Time membership"><span>JGT</span><small>LANGUAGE · CULTURE · DISCOVERY</small></div>
        </section>
        <section className="section membership-pricing" id="plans">
          <div className="eyebrow">Choose your membership</div>
          <h2>One programme. Three learning levels.</h2>
          <p className="sectionintro">Each level follows the same 28 themes, with a different depth of Japanese learning. Choose one level, or bring the complete programme together with Complete membership.</p>
          <div className="jgt-plan-grid">
            {plans.map((plan) => (
              <article className={plan.featured ? 'jgt-plan-card jgt-plan-featured' : 'jgt-plan-card'} key={plan.name}>
                {plan.featured && <div className="jgt-plan-ribbon">Full access</div>}
                <div className="eyebrow">{plan.name}</div>
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
                <div className="jgt-plan-price">{plan.price}<small> / month</small></div>
                <p>{plan.access}</p>
                <p>{plan.detail}</p>
                <Link className="button" href={`/register?plan=${plan.name.toLowerCase()}`}>Choose {plan.name}</Link>
              </article>
            ))}
          </div>
          <p className="sectionintro">Membership payments are not yet enabled. You can create an account and save your preferred plan; no payment will be taken until secure checkout is available.</p>
        </section>
        <section className="section membership-included">
          <div className="eyebrow">Included in JGT</div>
          <h2>A complete learning and culture experience.</h2>
          <ul>{included.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </main>
    </Layout>
  );
}
