import type { Metadata } from 'next';
import { Suspense } from 'react';
import FeedbackForm from './FeedbackForm';

export const metadata: Metadata = {
  title: 'Send feedback • ReactJav AI Academy',
  description: 'Report a problem or suggest an improvement to ReactJav AI Academy.',
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <FeedbackForm />
    </Suspense>
  );
}
