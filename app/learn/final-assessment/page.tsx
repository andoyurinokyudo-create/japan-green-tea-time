import Link from 'next/link';
import { Layout, PageHead } from '../../../components/Site';
import FinalAssessment from './FinalAssessment';

export default function FinalAssessmentPage() {
  return <Layout><main>
    <PageHead eyebrow="Japan Green Tea Time · Course review" title="The 28-day checkpoint" description="A cumulative review of vocabulary and useful expressions from across the JGT journey." />
    <div className="section" style={{ paddingTop: 8 }}><Link className="textlink" href="/learn">← Back to the learning room</Link></div>
    <FinalAssessment />
  </main></Layout>;
}
