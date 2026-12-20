'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  X,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Clock,
  Send,
} from 'lucide-react';
import { Course, Profile } from '@/types';
import BankTransferDetails from './BankTransferDetails';
import { LocalDataService } from '@/lib/supabase/client';

interface ProgrammeCheckoutModalProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function ProgrammeCheckoutModal({
  course,
  isOpen,
  onClose,
  onSuccess,
}: ProgrammeCheckoutModalProps) {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [paymentRef, setPaymentRef] = useState('');

  const [transferRef, setTransferRef] = useState('');

  useEffect(() => {
    setCurrentUser(LocalDataService.getCurrentUser());
    setPaymentRef(`RJ-ENR-${Math.floor(100000 + Math.random() * 900000)}`);
  }, [isOpen]);

  if (!isOpen || !course) return null;

  const formattedPrice = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(course.price || 120000);

  const handleCompletePayment = async () => {
    if (!currentUser || currentUser.id === 'guest') {
      onClose();
      router.push(`/auth?mode=signup&courseId=${course.id}&redirect=${encodeURIComponent(`/subscribe?courseId=${course.id}`)}`);
      return;
    }

    setIsProcessing(true);
    setSubmitError(null);
    const ref = transferRef.trim() || paymentRef;
    // Records a "payment pending" request; the registrar unlocks access after checking the transfer
    const res = await LocalDataService.processProgrammePayment(currentUser.id, course.id, course.price, ref);
    setIsProcessing(false);
    if (!res.success) {
      setSubmitError(res.message);
      return;
    }
    setIsSuccess(true);
    setSuccessMessage(res.message);
    if (onSuccess) onSuccess();
  };

  return (
    <div className="modal-overlay" style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(5, 7, 15, 0.85)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 500,
      padding: '1rem',
      animation: 'fadeIn 0.2s ease',
    }}>
      <div style={{
        background: 'var(--bg-surface-elevated)',
        border: '1px solid var(--border-accent)',
        borderRadius: '1.25rem',
        maxWidth: '620px',
        width: '100%',
        maxHeight: '92vh',
        overflowY: 'auto',
        boxShadow: 'var(--shadow-lg)',
        position: 'relative',
      }}>
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'color-mix(in srgb, var(--text-primary) 8%, transparent)',
            border: 'none',
            color: 'var(--text-secondary)',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 10,
          }}
          aria-label="Close checkout"
        >
          <X size={16} />
        </button>

        {!isSuccess ? (
          <div style={{ padding: '2rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
              <span className="badge badge-primary" style={{ fontSize: '0.8125rem' }}>
                {course.track || 'Engineering Track'}
              </span>
              <span className="badge badge-emerald" style={{ fontSize: '0.8125rem' }}>
                Cohort Enrolment Open
              </span>
            </div>

            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.35rem' }}>
              Enrol in {course.title}
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, marginBottom: '1.5rem' }}>
              Pay by bank transfer. Once the registrar confirms your payment you get full course modules, code sandboxes and campus intranet access.
            </p>

            {/* Price & Summary Box */}
            <div style={{
              background: 'color-mix(in srgb, var(--primary) 8%, transparent)',
              border: '1px solid color-mix(in srgb, var(--primary) 25%, transparent)',
              borderRadius: '1rem',
              padding: '1.25rem',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
            }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700 }}>
                  Programme Tuition Fee
                </span>
                <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                  {formattedPrice}
                </div>
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                  One-time cohort tuition fee (Includes Intranet & Certification)
                </span>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <Clock size={14} color="var(--primary)" />
                  <span>{course.duration_weeks || 12} Weeks Intensive</span>
                </div>
                <div style={{ display: 'block', fontSize: '0.8125rem', color: 'var(--success)', marginTop: '0.25rem' }}>
                  Reference: <code>{paymentRef}</code>
                </div>
              </div>
            </div>

            {/* Benefits Included Checklist */}
            <div style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '0.85rem',
              padding: '1rem',
              marginBottom: '1.5rem',
              fontSize: '0.82rem',
              color: 'var(--text-secondary)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
            }}>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                What your enrolment includes:
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={15} color="var(--success)" />
                <span>All {course.sections?.length || 8} structured curriculum modules, code repositories & video tutorials</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={15} color="var(--success)" />
                <span><strong>Campus Intranet Clearance</strong> (IDE Sandbox, CBT Exam Hub, Live Pairing Studio)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={15} color="var(--success)" />
                <span>Verified Certificate of Programme Completion upon coursework submission</span>
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <BankTransferDetails
                amountLabel={formattedPrice}
                memo={currentUser?.email || paymentRef}
                transferRef={transferRef}
                onTransferRefChange={setTransferRef}
              />
              {submitError && (
                <p role="alert" style={{ color: 'var(--accent-rose, var(--danger))', fontSize: '0.9rem', margin: '0.75rem 0 0' }}>
                  {submitError}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary"
                style={{ flex: 1, justifyContent: 'center' }}
                disabled={isProcessing}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleCompletePayment}
                className="btn btn-primary"
                style={{ flex: 2, justifyContent: 'center', gap: '0.5rem' }}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="animate-spin" size={16} />
                    <span>Submitting…</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>I have paid {formattedPrice}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Submitted: waiting for the registrar */
          <div role="status" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
            <div style={{
              width: '4.5rem',
              height: '4.5rem',
              borderRadius: '50%',
              background: 'color-mix(in srgb, var(--warning) 15%, transparent)',
              border: '2px solid color-mix(in srgb, var(--warning) 45%, transparent)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.25rem',
            }}>
              <Clock size={36} color="var(--accent-amber)" aria-hidden="true" />
            </div>

            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.5rem' }}>
              Payment submitted for review
            </h2>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, maxWidth: '480px', margin: '0 auto 1rem' }}>
              {successMessage}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, maxWidth: '480px', margin: '0 auto 2rem' }}>
              We will email you when your payment is confirmed. If you can&apos;t find our email in your inbox, please
              check your <strong style={{ color: '#ffffff' }}>spam or junk folder</strong>.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '380px', margin: '0 auto' }}>
              <Link
                href="/dashboard"
                onClick={onClose}
                className="btn btn-primary"
                style={{ justifyContent: 'center', gap: '0.5rem', padding: '0.85rem' }}
              >
                <span>Go to my dashboard</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
