import React from 'react';
import AccessGuard from '@/components/auth/AccessGuard';

/**
 * Final tests need a signed-in student. Each test page then checks access:
 * every course's test needs a current pass (or an approved payment for that course).
 */
export default function CBTLayout({ children }: { children: React.ReactNode }) {
  return (
    <AccessGuard level="authenticated" pageTitle="CBT Examination & Certification Center">
      {children}
    </AccessGuard>
  );
}
