'use client';

import React, { useMemo, useState } from 'react';
import { BookOpen, Clock, GraduationCap, Search, Users } from 'lucide-react';
import { IntranetAccessRequest } from '@/types';

interface RegistrarStudentCoursesProps {
  requests: IntranetAccessRequest[];
  onRevoke: (requestId: string, label: string) => void;
}

interface StudentSummary {
  email: string;
  name: string;
  avatar?: string;
  approved: IntranetAccessRequest[];
  pending: IntranetAccessRequest[];
  closed: IntranetAccessRequest[];
}

const itemName = (r: IntranetAccessRequest) =>
  r.course_title || (r.track_name ? `1-on-1 Tutoring: ${r.track_name}` : r.plan_name);

const formatDate = (iso?: string) => (iso ? new Date(iso).toLocaleDateString() : '');

/**
 * One card per student, built from the server's access requests:
 * what they have been approved for, what is waiting, and past declines or revokes.
 */
export default function RegistrarStudentCourses({ requests, onRevoke }: RegistrarStudentCoursesProps) {
  const [query, setQuery] = useState('');

  const students = useMemo(() => {
    const byEmail = new Map<string, StudentSummary>();
    // Newest first so the name and avatar come from the latest request
    const sorted = [...requests].sort((a, b) =>
      (b.reviewed_at || b.payment_date || '').localeCompare(a.reviewed_at || a.payment_date || '')
    );
    for (const r of sorted) {
      const email = (r.user_email || '').toLowerCase();
      if (!email) continue;
      let s = byEmail.get(email);
      if (!s) {
        s = { email, name: r.user_name, avatar: r.user_avatar, approved: [], pending: [], closed: [] };
        byEmail.set(email, s);
      }
      if (r.status === 'active') s.approved.push(r);
      else if (r.status === 'pending_approval') s.pending.push(r);
      else s.closed.push(r);
    }
    return Array.from(byEmail.values()).sort(
      (a, b) => b.approved.length - a.approved.length || a.name.localeCompare(b.name)
    );
  }, [requests]);

  const q = query.trim().toLowerCase();
  const visible = q
    ? students.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.email.includes(q) ||
          [...s.approved, ...s.pending].some((r) => itemName(r).toLowerCase().includes(q))
      )
    : students;

  const totalApproved = students.reduce((n, s) => n + s.approved.length, 0);

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Users size={16} aria-hidden="true" />
          {students.length} {students.length === 1 ? 'student' : 'students'} · {totalApproved} approved{' '}
          {totalApproved === 1 ? 'enrolment' : 'enrolments'}
        </p>
        <label style={{ position: 'relative', flex: '1 1 260px', maxWidth: '360px' }}>
          <span className="sr-only">Search students or courses</span>
          <Search size={16} aria-hidden="true" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="search"
            className="form-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email or course"
            style={{ paddingLeft: '2.25rem' }}
          />
        </label>
      </div>

      {visible.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          {students.length === 0 ? 'No enrolment requests yet.' : 'No students match your search.'}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', gap: '1rem' }}>
          {visible.map((s) => (
            <article key={s.email} className="glass-card" style={{ padding: '1.25rem', borderRadius: '1rem' }}>
              <header style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                {s.avatar ? (
                  <img src={s.avatar} alt="" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                ) : (
                  <span aria-hidden="true" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--bg-surface-elevated)', color: 'var(--text-secondary)', fontWeight: 700 }}>
                    {s.name.charAt(0).toUpperCase()}
                  </span>
                )}
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{s.name}</h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', overflowWrap: 'anywhere' }}>{s.email}</span>
                </div>
              </header>

              <h4 style={{ margin: '0 0 0.5rem', fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                Approved ({s.approved.length})
              </h4>
              {s.approved.length === 0 ? (
                <p style={{ margin: '0 0 0.75rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Nothing approved yet.</p>
              ) : (
                <ul style={{ listStyle: 'none', margin: '0 0 0.75rem', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {s.approved.map((r) => (
                    <li key={r.id} style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem', padding: '0.6rem 0.75rem', borderRadius: '0.6rem', background: 'color-mix(in srgb, var(--success) 8%, transparent)', border: '1px solid color-mix(in srgb, var(--success) 25%, transparent)' }}>
                      <div style={{ minWidth: 0 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                          {r.kind === 'tutoring' ? <GraduationCap size={15} aria-hidden="true" /> : <BookOpen size={15} aria-hidden="true" />}
                          {itemName(r)}
                        </span>
                        <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                          Approved {formatDate(r.reviewed_at)}
                          {r.payment_reference ? ` · Ref ${r.payment_reference}` : ''}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRevoke(r.id, `${s.name} (${itemName(r)})`)}
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '0.3rem 0.6rem', fontSize: '0.8125rem', flexShrink: 0 }}
                        aria-label={`Revoke ${itemName(r)} for ${s.name}`}
                      >
                        Revoke
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {s.pending.length > 0 && (
                <p style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem', margin: '0 0 0.5rem', fontSize: '0.875rem', color: 'var(--accent-amber)' }}>
                  <Clock size={15} aria-hidden="true" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                  <span>Awaiting approval: {s.pending.map(itemName).join(', ')}</span>
                </p>
              )}

              {s.closed.length > 0 && (
                <details style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <summary style={{ cursor: 'pointer' }}>History ({s.closed.length} declined or revoked)</summary>
                  <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.1rem' }}>
                    {s.closed.map((r) => (
                      <li key={r.id}>
                        {itemName(r)}: {r.status === 'rejected' ? 'declined' : 'revoked'} {formatDate(r.reviewed_at)}
                        {r.rejection_reason ? ` (${r.rejection_reason})` : ''}
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
