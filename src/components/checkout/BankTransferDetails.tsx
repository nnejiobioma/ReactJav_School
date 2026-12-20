'use client';

import React from 'react';
import { Building2, Info } from 'lucide-react';

// Real bank details come from Vercel environment variables, so no account
// number is ever hard-coded. Until they are set, students are told the
// admissions team will send the details.
const BANK_NAME = process.env.NEXT_PUBLIC_BURSAR_BANK_NAME || '';
const ACCOUNT_NAME = process.env.NEXT_PUBLIC_BURSAR_ACCOUNT_NAME || '';
const ACCOUNT_NUMBER = process.env.NEXT_PUBLIC_BURSAR_ACCOUNT_NUMBER || '';

export const hasBankDetails = Boolean(BANK_NAME && ACCOUNT_NAME && ACCOUNT_NUMBER);

interface BankTransferDetailsProps {
  amountLabel: string;
  /** Reference the student should put on the transfer (their email works well). */
  memo: string;
  transferRef: string;
  onTransferRefChange: (value: string) => void;
}

export default function BankTransferDetails({
  amountLabel,
  memo,
  transferRef,
  onTransferRefChange,
}: BankTransferDetailsProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div
        style={{
          background: 'var(--bg-surface-elevated)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '0.75rem',
          padding: '1.1rem 1.25rem',
          fontSize: '0.875rem',
          lineHeight: 1.6,
        }}
      >
        <p style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-primary)', fontWeight: 700, margin: '0 0 0.5rem' }}>
          <Building2 size={16} aria-hidden="true" />
          Pay {amountLabel} by bank transfer
        </p>
        {hasBankDetails ? (
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
            Bank: <strong>{BANK_NAME}</strong>
            <br />
            Account name: <strong>{ACCOUNT_NAME}</strong>
            <br />
            Account number: <strong style={{ fontFamily: 'monospace' }}>{ACCOUNT_NUMBER}</strong>
            <br />
            Transfer note: <strong>{memo}</strong>
          </p>
        ) : (
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
            Submit this form and our admissions team will email you the bank details for your transfer.
            Please use <strong>{memo}</strong> as the transfer note. If you can&apos;t find our email, check your
            spam or junk folder.
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="transfer-reference"
          style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}
        >
          Transfer reference or receipt number {hasBankDetails ? '' : '(optional)'}
        </label>
        <input
          id="transfer-reference"
          type="text"
          className="form-input"
          required={hasBankDetails}
          maxLength={100}
          value={transferRef}
          onChange={(e) => onTransferRefChange(e.target.value)}
          placeholder="e.g. the session ID on your bank receipt"
        />
      </div>

      <p style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start', fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
        <Info size={15} aria-hidden="true" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
        Your access is unlocked once the registrar confirms the transfer, usually within one working day.
      </p>
    </div>
  );
}
