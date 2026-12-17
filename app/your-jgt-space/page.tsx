import { Layout, PageHead } from '../../components/Site';
import MemberSpace from './MemberSpace';

export default function YourJgtSpacePage() {
  return <Layout><main><PageHead eyebrow="Your Japan Green Tea Time" title="Your JGT Space" description="A personal place to continue learning, revisit your lessons and follow your Japanese journey." /><MemberSpace /></main></Layout>;
}
