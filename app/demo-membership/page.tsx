import type { Metadata } from 'next';
import DemoMembership from './DemoMembership';

export const metadata: Metadata = {
  title: 'Membership Demo | Japan Green Tea Time',
  robots: { index: false, follow: false },
};

export default function DemoMembershipPage() {
  return <DemoMembership />;
}
