'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Gift, MessageSquareText, Save } from 'lucide-react';
import type { IntranetAccessRequest } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';
import { FREE_PASS_PATH, formatOfferDate, freePassClosedReason, isFreePassRequest, withFreePassDefaults, type FreePassOffer } from '@/lib/freePass';
import { useFreePass } from './useFreePass';
import styles from './freePass.module.css';

const label: React.CSSProperties = { display: 'grid', gap: '0.35rem', fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' };
const input: React.CSSProperties = {
  padding: '0.6rem 0.75rem',
  borderRadius: '0.6rem',
  border: '1px solid var(--border-subtle)',
  background: 'var(--bg-surface)',
  color: 'var(--text-primary)',
  font: 'inherit',
  fontWeight: 400,
};

const STATE_TEXT = { off: 'Switched off', ended: 'Ended (past the last day)', full: 'Full (every pass claimed)' } as const;

/**
 * Registrar desk: switch the free pass offer on or off, set its last day, the
 * number of passes and the banner wording, and see who has claimed one.
 */
export default function FreePassAdminPanel({ requests }: { requests: IntranetAccessRequest[] }) {
  const { offer: saved } = useFreePass();
  const [form, setForm] = useState<FreePassOffer>(saved);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  // Follow saved changes (another tab, a server sync), but only when they really differ
  const savedKey = JSON.stringify(saved);
  useEffect(() => setForm(JSON.parse(savedKey)), [savedKey]);

  const claims = useMemo(
    () => requests.filter(isFreePassRequest).sort((a, b) => (b.payment_date || '').localeCompare(a.payment_date || '')),
    [requests]
  );
  const now = new Date().toISOString();
  const closed = freePassClosedReason(saved, now, claims.length);
  const running = claims.filter((r) => LocalDataService.isLiveApproval(r)).length;

  const set = <K extends keyof FreePassOffer>(key: K, value: FreePassOffer[K]) => setForm((f) => ({ ...f, [key]: value }));

  const save = async () => {
    setBusy(true);
    setNote(null);
    const ok = await LocalDataService.saveFreePassOffer(withFreePassDefaults(form));
    setBusy(false);
    setNote(ok ? 'Saved. The site shows the change within a minute.' : 'Could not save. Check your connection and sign in again.');
  };

  return (
    <section className={styles.card} style={{ padding: '1.5rem', marginBottom: '2rem' }} aria-labelledby="free-pass-admin">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 id="free-pass-admin" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0, fontSize: '1.25rem', color: 'var(--text-primary)' }}>
          <Gift size={20} color="var(--primary)" /> Free 1-month pass offer
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <Link href={FREE_PASS_PATH} className="btn btn-outline btn-sm" target="_blank">
            Open the offer page <ExternalLink size={14} />
          </Link>
          <Link href="/admin/feedback" className="btn btn-outline btn-sm">
            <MessageSquareText size={14} /> Learner feedback
          </Link>
        </div>
      </div>

      <p style={{ margin: '0 0 1.25rem', color: 'var(--text-secondary)' }}>
        <strong style={{ color: closed ? 'var(--warning)' : 'var(--success, #059669)' }}>
          {closed ? STATE_TEXT[closed] : 'Open'}
        </strong>
        {' · '}
        {claims.length} claimed{saved.max_claims > 0 ? ` of ${saved.max_claims}` : ''} · {running} still running · last day to claim{' '}
        {formatOfferDate(saved.claim_until)}
      </p>

      <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginBottom: '1rem' }}>
        <label style={{ ...label, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <input type="checkbox" checked={form.enabled} onChange={(e) => set('enabled', e.target.checked)} style={{ width: 18, height: 18 }} />
          Offer switched on
        </label>
        <label style={label}>
          Last day to claim
          <input
            type="date"
            style={input}
            value={form.claim_until.slice(0, 10)}
            onChange={(e) => e.target.value && set('claim_until', `${e.target.value}T23:59:59.000Z`)}
          />
        </label>
        <label style={label}>
          Number of passes (0 = no limit)
          <input
            type="number"
            min={0}
            max={100000}
            style={input}
            value={form.max_claims}
            onChange={(e) => set('max_claims', Math.max(0, Math.floor(Number(e.target.value) || 0)))}
          />
        </label>
      </div>
      <div style={{ display: 'grid', gap: '1rem', marginBottom: '1rem' }}>
        <label style={label}>
          Top strip text
          <input style={input} maxLength={200} value={form.strip_text} onChange={(e) => set('strip_text', e.target.value)} />
        </label>
        <label style={label}>
          Banner heading
          <input style={input} maxLength={120} value={form.headline} onChange={(e) => set('headline', e.target.value)} />
        </label>
        <label style={label}>
          Banner text
          <textarea style={{ ...input, minHeight: 90, resize: 'vertical' }} maxLength={600} value={form.message} onChange={(e) => set('message', e.target.value)} />
        </label>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginBottom: claims.length ? '1.5rem' : 0 }}>
        <button type="button" className="btn btn-primary btn-sm" onClick={save} disabled={busy}>
          <Save size={15} /> {busy ? 'Saving…' : 'Save offer settings'}
        </button>
        {note && (
          <span role="status" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {note}
          </span>
        )}
      </div>

      {claims.length > 0 && (
        <details>
          <summary style={{ cursor: 'pointer', fontWeight: 700, color: 'var(--text-primary)' }}>Who has claimed a free pass ({claims.length})</summary>
          <div style={{ overflowX: 'auto', marginTop: '0.75rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '0.5rem' }}>Student</th>
                  <th style={{ padding: '0.5rem' }}>Claimed</th>
                  <th style={{ padding: '0.5rem' }}>Ends</th>
                  <th style={{ padding: '0.5rem' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {claims.map((r) => {
                  const live = LocalDataService.isLiveApproval(r);
                  return (
                    <tr key={r.id} style={{ borderTop: '1px solid var(--border-subtle)' }}>
                      <td style={{ padding: '0.5rem' }}>
                        <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{r.user_name}</div>
                        <div style={{ color: 'var(--text-muted)' }}>{r.user_email}</div>
                      </td>
                      <td style={{ padding: '0.5rem' }}>{formatOfferDate(r.payment_date)}</td>
                      <td style={{ padding: '0.5rem' }}>{r.expires_at ? formatOfferDate(r.expires_at) : '—'}</td>
                      <td style={{ padding: '0.5rem' }}>
                        {r.status !== 'active' ? 'Revoked' : live ? 'Running' : 'Ended'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </section>
  );
}
