import Link from 'next/link';
import { Layout, PageHead } from '../../components/Site';

const plans = [
  { name: 'Beginner', price: '£20', detail: 'A focused pathway for learners building their foundations.', access: 'Beginner lessons and quizzes only.' },
  { name: 'Intermediate', price: '£20', detail: 'A dedicated pathway for learners developing confidence and range.', access: 'Intermediate lessons and quizzes only.' },
  { name: 'Advanced', price: '£20', detail: 'A focused pathway for nuanced, confident Japanese.', access: 'Advanced lessons and quizzes only.' },
  { name: 'Complete', price: '£50', detail: 'The full JGT learning journey, with all three levels.', access: 'Beginner, Intermediate and Advanced.' },
];

export default function Membership() {
  return <Layout><main>
    <PageHead eyebrow="Learn with JGT · Membership" title="A little more Japan, every day." description="A thoughtful Japanese learning membership shaped by language, music, food, travel and the culture of everyday Japan. Learn at your own pace, wherever you are." />
    <section className="membership-intro"><div><div className="eyebrow">The complete JGT experience</div><h2>Learn Japanese.<br/><i>Discover the culture.</i></h2><p>Move beyond memorising words. Build practical Japanese through original JGT themes, authentic stories, audio and carefully structured practice.</p><Link className="button" href="/themes">Explore the 28 themes</Link></div><div className="membership-mark" aria-label="Japan Green Tea Time membership"><span>JGT</span><small>LANGUAGE · CULTURE · DISCOVERY</small></div></section>
    <section className="section membership-pricing"><div className="eyebrow">Choose your membership</div><h2>Choose your learning level.</h2><p className="sectionintro">Each level membership gives access to its matching learning level. Complete membership opens all three levels.</p><div className="pricing-grid pricing-grid-four">{plans.map(plan=><article className="price-card" key={plan.name}><div className="eyebrow">{plan.name}</div><div className="price">{plan.price}<span> / month</span></div><p>{plan.detail}</p><div className="price-note">{plan.access}</div><Link className="button" href="/your-jgt-space">Create your JGT account</Link></article>)}</div><p className="pricing-footnote">Membership entitlements are enforced by the JGT backend. Payment checkout is not enabled in this Preview while the account and access journey is being tested.</p></section>
    <section className="section"><div className="eyebrow">A further way to belong</div><h2>Lifetime membership.</h2><p className="sectionintro">A lifetime membership option is part of the planned JGT offer. Its final price and checkout terms will be confirmed before applications open.</p><span className="coming-soon">Lifetime option · Details to be announced</span></section>
    <section className="section membership-includes"><div className="eyebrow">Included in the JGT learning experience</div><h2>Your Japanese journey.</h2><div className="benefit-grid">{['28 original themes across six categories','Level-specific vocabulary, grammar and JLPT alignment','Yurino and verified native-speaker audio when supplied','Listening, speaking, writing and practical exercises','Member quizzes with detailed feedback','Saved learning progress across devices','Cultural stories, behind-the-scenes notes and niche discoveries','Standalone Books & Novels feature, including poetry'].map((item,i)=><div className="benefit" key={item}><span>{String(i+1).padStart(2,'0')}</span><p>{item}</p></div>)}</div></section>
    <section className="membership-bottom"><div className="eyebrow">Your Japanese journey begins here</div><h2>One theme.<br/><i>One song. 28 days.</i></h2><Link className="button" href="/your-jgt-space">Enter Your JGT Space</Link></section>
  </main></Layout>;
}
