import type { Metadata } from 'next';
import FreePassPage from './FreePassPage';

export const metadata: Metadata = {
  title: 'Free 1-month pass • ReactJav AI Academy',
  description:
    'Claim a free 1-month pass to ReactJav AI Academy: every self-paced course, quiz, final test and certificate, with no payment needed.',
  alternates: { canonical: '/free-pass' },
};

export default function Page() {
  return <FreePassPage />;
}
