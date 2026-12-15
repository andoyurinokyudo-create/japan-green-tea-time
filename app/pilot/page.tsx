import Link from 'next/link';
import { Layout, PageHead } from '../../components/Site';
import './pilot.css';

const waves = [
  { number: '01', name: 'First wave', places: '20 places', purpose: 'Find technical and learning issues early.' },
  { number: '02', name: 'Second wave', places: '30 places', purpose: 'Test improvements with a larger group.' },
  { number: '03', name: 'Final wave', places: '50 places', purpose: 'Validate demand at the full pilot scale.' },
];

export default function FoundingStudentsPage() {
  return <Layout><main className="member-page pilot-page">
    <PageHead eyebrow="A limited JGT invitation · 100 places" title="Become a JGT Founding Student." description="Experience a month of Japanese language and culture with Japan Green Tea Time — and help shape what comes next." />
    <section className="pilot-intro">
      <p className="pilot-kicker">THE FOUNDING STUDENTS PILOT</p>
      <h2>One month to discover a different way to learn Japanese.</h2>
      <p>We are inviting up to 100 motivated learners to experience a carefully selected collection of JGT lessons, videos, podcasts, cultural stories and practical Japanese activities before the full commercial launch.</p>
      <div className="pilot-facts"><div><strong>100</strong><span>places in total</span></div><div><strong>30 days</strong><span>complimentary access</span></div><div><strong>£0</strong><span>no payment details</span></div></div>
      <p className="pilot-disclaimer">The development branch contains all 28 interactive theme lessons across three levels. Lesson content and media still require editorial review, and some pronunciation currently uses device text-to-speech rather than studio recordings. The exact pilot experience will be described before each participant is invited.</p>
      <Link className="member-submit member-link-button" href="/pilot/apply">Apply to become a Founding Student</Link>
    </section>
    <section className="pilot-section"><span className="member-kicker">WHAT YOU WILL EXPERIENCE</span><h2>Language, culture and everyday Japan.</h2><div className="pilot-benefits"><article><h3>Learn at your level</h3><p>Choose your preferred starting level. Pilot access lets you explore all three levels and switch if another feels more suitable.</p></article><article><h3>Explore beyond textbooks</h3><p>Japanese videos, podcasts, cultural stories and practical situations drawn from the JGT collection.</p></article><article><h3>Help shape JGT</h3><p>Share feedback during the month and help us understand what learners value most.</p></article></div></section>
    <section className="pilot-section"><span className="member-kicker">A CAREFULLY RELEASED PILOT</span><h2>Three invitation waves.</h2><div className="pilot-waves">{waves.map(w=><article key={w.number}><span>{w.number}</span><div><h3>{w.name} · {w.places}</h3><p>{w.purpose}</p></div></article>)}</div></section>
    <section className="pilot-section"><span className="member-kicker">AFTER THE PILOT</span><h2>No surprise charges. No automatic renewal.</h2><p>Your 30-day access will end on the date stated in your invitation unless JGT explicitly extends it. No payment card is requested and no automatic charge will be made. If you wish to continue, you may choose a regular membership separately.</p><div className="pilot-prices"><p><strong>Beginner</strong><span>£20/month</span></p><p><strong>Intermediate</strong><span>£20/month</span></p><p><strong>Advanced</strong><span>£20/month</span></p><p><strong>Complete · all three levels</strong><span>£50/month</span></p></div><p className="pilot-small">Pilot participation does not create a permanent discount or lifetime membership.</p></section>
    <section className="pilot-close"><h2>Curious about Japan? Begin with us.</h2><Link className="member-submit member-link-button" href="/pilot/apply">Apply for an invitation</Link></section>
  </main></Layout>;
}
