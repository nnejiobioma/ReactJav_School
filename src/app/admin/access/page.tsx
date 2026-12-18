'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  DollarSign, 
  Users, 
  Search, 
  Filter, 
  RefreshCw, 
  ExternalLink, 
  CreditCard, 
  Building, 
  UserCheck, 
  Calendar,
  Sparkles,
  Lock,
  GraduationCap
} from 'lucide-react';
import { Profile, IntranetAccessRequest, SubscriptionStatus, UserRole } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';
import TutoringAttendanceTracker from '@/components/attendance/TutoringAttendanceTracker';
import AccessGuard from '@/components/auth/AccessGuard';
import RegistrarStudentCourses from '@/components/admin/RegistrarStudentCourses';

export default function AdminAccessPage() {
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [requests, setRequests] = useState<IntranetAccessRequest[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'clearance' | 'students' | 'attendance'>('clearance');

  const loadData = () => {
    setCurrentUser(LocalDataService.getCurrentUser());
    setRequests(LocalDataService.getIntranetRequests());
  };

  useEffect(() => {
    loadData();
    LocalDataService.syncFromServer().then(loadData);

    const handleStorage = () => {
      loadData();
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const showFeedback = (message: string) => {
    setActionFeedback(message);
    setTimeout(() => setActionFeedback(null), 4000);
  };

  const handleGrant = async (requestId: string, studentName: string) => {
    const res = await LocalDataService.grantIntranetAccess(requestId);
    loadData();
    showFeedback(res.success ? `Access approved for ${studentName}.` : `Could not approve: ${res.error}`);
  };

  const handleReject = async (requestId: string, studentName: string, isTutoring = false) => {
    const reason = prompt(
      'Reason for rejecting (the student will see this):',
      isTutoring ? 'We are not able to offer tutoring for this request at the moment.' : 'We could not find this payment in our account.'
    );
    if (reason === null) return;
    const res = await LocalDataService.rejectIntranetAccess(requestId, reason);
    loadData();
    showFeedback(res.success ? `Request rejected for ${studentName}.` : `Could not reject: ${res.error}`);
  };

  const handleRevoke = async (requestId: string, studentName: string) => {
    if (!confirm(`Revoke access for ${studentName}?`)) return;
    const res = await LocalDataService.revokeIntranetAccess(requestId);
    loadData();
    showFeedback(res.success ? `Access revoked for ${studentName}.` : `Could not revoke: ${res.error}`);
  };

  // Metrics
  const totalRequests = requests.length;
  const pendingCount = requests.filter((r) => r.status === 'pending_approval').length;
  const activeCount = requests.filter((r) => r.status === 'active').length;
  const totalRevenue = requests
    .filter((r) => r.status === 'active' || r.status === 'pending_approval')
    .reduce((sum, r) => sum + r.amount_paid, 0);

  // Filtered requests
  const filteredRequests = requests.filter((r) => {
    const matchesStatus = filterStatus === 'all' || r.status === filterStatus;
    const matchesSearch = 
      r.user_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.user_email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.payment_reference.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <AccessGuard level="admin" pageTitle="Registrar Clearance Desk">
      <div className="container" style={{ padding: '3rem 1rem 6rem' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.35rem 0.85rem',
            borderRadius: '9999px',
            background: 'color-mix(in srgb, var(--warning) 10%, transparent)',
            border: '1px solid color-mix(in srgb, var(--warning) 30%, transparent)',
            color: 'var(--warning)',
            fontSize: '0.75rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '0.75rem',
          }}>
            <ShieldCheck size={14} />
            <span>Registrar & Academic Bursar Console</span>
          </div>

          <h1 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            Student Subscription & Intranet Clearance
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Review incoming student tuition payments and issue authenticated campus intranet admission clearance.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link href="/intranet" className="btn btn-secondary btn-sm">
            <Building size={16} />
            <span>View Intranet Portal</span>
          </Link>
          <Link href="/subscribe" className="btn btn-outline btn-sm">
            <CreditCard size={16} />
            <span>Test Student Payment Page</span>
          </Link>
        </div>
      </div>

      {/* Admin Section Tabs */}
      <div style={{
        display: 'flex',
        gap: '0.75rem',
        borderBottom: '1px solid var(--border-subtle)',
        marginBottom: '2rem',
        paddingBottom: '0.25rem'
      }}>
        <button
          onClick={() => setActiveTab('clearance')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.25rem',
            background: 'transparent',
            border: 'none',
            borderBottom: activeTab === 'clearance' ? '2px solid var(--primary)' : '2px solid transparent',
            color: activeTab === 'clearance' ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
        >
          <ShieldCheck size={18} color={activeTab === 'clearance' ? 'var(--primary)' : 'var(--text-muted)'} />
          <span>Tuition & Bursar Clearance</span>
          {pendingCount > 0 && (
            <span style={{
              background: 'color-mix(in srgb, var(--warning) 20%, transparent)',
              color: 'var(--warning)',
              fontSize: '0.8125rem',
              padding: '0.15rem 0.5rem',
              borderRadius: '9999px',
              fontWeight: 700,
            }}>
              {pendingCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('students')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.25rem',
            background: 'transparent',
            border: 'none',
            borderBottom: activeTab === 'students' ? '2px solid var(--primary)' : '2px solid transparent',
            color: activeTab === 'students' ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
        >
          <GraduationCap size={18} color={activeTab === 'students' ? 'var(--primary)' : 'var(--text-muted)'} />
          <span>Student Courses</span>
        </button>

        <button
          onClick={() => setActiveTab('attendance')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.25rem',
            background: 'transparent',
            border: 'none',
            borderBottom: activeTab === 'attendance' ? '2px solid var(--accent-emerald)' : '2px solid transparent',
            color: activeTab === 'attendance' ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
        >
          <Calendar size={18} color={activeTab === 'attendance' ? 'var(--accent-emerald)' : 'var(--text-muted)'} />
          <span>Direct Tutoring Attendance Audit</span>
        </button>
      </div>

      {activeTab === 'students' ? (
        <RegistrarStudentCourses requests={requests} onRevoke={handleRevoke} />
      ) : activeTab === 'attendance' ? (
        <div>
          <div style={{
            background: 'color-mix(in srgb, var(--success) 8%, transparent)',
            border: '1px solid color-mix(in srgb, var(--success) 25%, transparent)',
            borderRadius: '1rem',
            padding: '1.25rem 1.5rem',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                Dean & Bursar Attendance Verification Audit
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                Monthly dual-verification audit ledger for direct tutoring fellows. Sessions require both student and instructor sign-off to qualify for certification.
              </p>
            </div>
            <Link href="/tutoring/attendance" className="btn btn-outline btn-sm">
              <ExternalLink size={14} />
              <span>Full Attendance Portal</span>
            </Link>
          </div>

          <TutoringAttendanceTracker initialRole="admin" />
        </div>
      ) : (
        <>

      {/* Action Feedback Toast */}
      {actionFeedback && (
        <div style={{
          padding: '0.85rem 1.25rem',
          borderRadius: '0.75rem',
          background: 'color-mix(in srgb, var(--success) 15%, transparent)',
          border: '1px solid color-mix(in srgb, var(--success) 40%, transparent)',
          color: 'var(--success)',
          fontSize: '0.85rem',
          fontWeight: 600,
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          animation: 'fadeIn 0.2s ease',
        }}>
          <CheckCircle2 size={16} />
          <span>{actionFeedback}</span>
        </div>
      )}

      {/* KPI Stats Strip */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2.5rem',
      }}>
        <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Pending Approvals
            </span>
            <Clock size={18} color="var(--accent-amber)" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--warning)' }}>
            {pendingCount}
          </div>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            Requires Bursar verification
          </span>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Active Intranet Scholars
            </span>
            <Users size={18} color="var(--accent-emerald)" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--success)' }}>
            {activeCount}
          </div>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            Granted full campus access
          </span>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Total Tuition Logged
            </span>
            <DollarSign size={18} color="var(--primary)" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            ${totalRevenue.toLocaleString()}
          </div>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            Active & Pending admissions
          </span>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Total Applications
            </span>
            <ShieldCheck size={18} color="var(--text-muted)" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>
            {totalRequests}
          </div>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            All-time enrolment ledger
          </span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1.5rem',
      }}>
        {/* Status Filter Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--bg-surface)', padding: '0.3rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
          {[
            { id: 'all', label: 'All Requests' },
            { id: 'pending_approval', label: `Pending (${pendingCount})` },
            { id: 'active', label: 'Active Fellows' },
            { id: 'rejected', label: 'Declined' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterStatus(tab.id)}
              style={{
                padding: '0.4rem 0.85rem',
                borderRadius: '0.5rem',
                border: 'none',
                background: filterStatus === tab.id ? 'var(--primary-strong)' : 'transparent',
                color: filterStatus === tab.id ? '#ffffff' : 'var(--text-secondary)',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div style={{ position: 'relative', width: '280px' }}>
          <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Search student or ref..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '2.5rem', fontSize: '0.85rem', paddingTop: '0.5rem', paddingBottom: '0.5rem' }}
          />
        </div>
      </div>

      {/* Requests Table */}
      <div className="glass-card" style={{ borderRadius: '1.25rem', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width: '100%', minWidth: '760px', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ background: 'var(--bg-surface-elevated)', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <th style={{ padding: '1rem 1.25rem' }}>Student Candidate</th>
                <th style={{ padding: '1rem 1.25rem' }}>Request</th>
                <th style={{ padding: '1rem 1.25rem' }}>Payment</th>
                <th style={{ padding: '1rem 1.25rem' }}>Submission Date</th>
                <th style={{ padding: '1rem 1.25rem' }}>Status</th>
                <th style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>Registrar Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((req) => (
                <tr key={req.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  {/* Candidate */}
                  <td style={{ padding: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <img
                        src={req.user_avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                        alt={req.user_name}
                        style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                      <div>
                        <span style={{ fontWeight: 700, color: 'var(--text-primary)', display: 'block' }}>
                          {req.user_name}
                        </span>
                        <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                          {req.user_email}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Plan */}
                  <td style={{ padding: '1.25rem' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{req.plan_name}</span>
                    {req.kind === 'tutoring' && !req.amount_paid ? (
                      <TutoringRequestDetails details={req.details} />
                    ) : (
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'block' }}>
                        ${req.amount_paid} {req.kind === 'subscription' ? 'course pass' : 'tuition paid'}
                      </span>
                    )}
                    {req.expires_at && (
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'block' }}>
                        {new Date(req.expires_at).getTime() > Date.now() ? 'Valid until' : 'Ended'}{' '}
                        {new Date(req.expires_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    )}
                  </td>

                  {/* Payment Details */}
                  <td style={{ padding: '1.25rem' }}>
                    {req.kind === 'tutoring' && !req.amount_paid ? (
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                        Tutoring request: no payment taken. Contact the family to agree times and fees.
                      </span>
                    ) : (
                      <>
                        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: 'var(--primary)', display: 'block' }}>
                          {req.payment_reference}
                        </span>
                        <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                          {req.payment_method.replace('_', ' ')}
                        </span>
                      </>
                    )}
                  </td>

                  {/* Date */}
                  <td style={{ padding: '1.25rem', color: 'var(--text-secondary)' }}>
                    {new Date(req.payment_date).toLocaleDateString()}
                    <span style={{ display: 'block', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                      {new Date(req.payment_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </td>

                  {/* Status Badge */}
                  <td style={{ padding: '1.25rem' }}>
                    {req.status === 'pending_approval' && (
                      <span className="badge badge-amber">
                        Pending Clearance
                      </span>
                    )}
                    {req.status === 'active' && req.expires_at && new Date(req.expires_at).getTime() <= Date.now() ? (
                      <span className="badge">Pass Ended</span>
                    ) : req.status === 'active' && (
                      <span className="badge badge-emerald">
                        ● {req.kind === 'subscription' ? 'Pass Active' : 'Intranet Active'}
                      </span>
                    )}
                    {req.status === 'rejected' && (
                      <span className="badge badge-red" title={req.rejection_reason || ''}>
                        Declined
                      </span>
                    )}
                    {req.status === 'expired' && (
                      <span className="badge" title={req.rejection_reason || ''}>
                        Revoked
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td style={{ padding: '1.25rem', textAlign: 'right' }}>
                    {req.status === 'pending_approval' && (
                      <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                        <button
                          onClick={() => handleGrant(req.id, req.user_name)}
                          className="btn btn-primary btn-sm"
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.8125rem' }}
                        >
                          <ShieldCheck size={14} />
                          <span>Grant Access</span>
                        </button>

                        <button
                          onClick={() => handleReject(req.id, req.user_name, req.kind === 'tutoring' && !req.amount_paid)}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '0.35rem 0.6rem', fontSize: '0.8125rem', color: 'var(--accent-red)' }}
                        >
                          <XCircle size={14} />
                          <span>Decline</span>
                        </button>
                      </div>
                    )}

                    {req.status === 'active' && (
                      <button
                        onClick={() => handleRevoke(req.id, req.user_name)}
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.8125rem', color: 'var(--text-muted)' }}
                      >
                        <span>Revoke Pass</span>
                      </button>
                    )}

                    {(req.status === 'rejected' || req.status === 'expired') && (
                      <button
                        onClick={() => handleGrant(req.id, req.user_name)}
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.8125rem', color: 'var(--primary)' }}
                      >
                        <RefreshCw size={12} />
                        <span>Re-evaluate & Grant</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredRequests.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              No access requests matching current filters.
            </div>
          )}
        </div>
      </div>
        </>
      )}
    </div>
    </AccessGuard>
  );
}

/** The learner, lesson and contact details sent with a 1-on-1 tutoring request. */
function TutoringRequestDetails({ details }: { details?: Record<string, any> }) {
  if (!details) return null;
  const rows: [string, unknown][] = [
    ['Learner', [details.learnerName, details.age ? `age ${details.age}` : ''].filter(Boolean).join(', ')],
    ['Lessons', [details.frequency, details.preferredTime].filter(Boolean).join(', ')],
    ['Goal', details.objective],
    ['Parent', [details.parentName, details.parentRelationship].filter(Boolean).join(', ')],
    ['Phone', details.parentPhone || details.phone],
    ['Email', details.parentEmail || details.email],
    ['Notes', details.notes],
  ];
  return (
    <dl style={{ margin: '0.4rem 0 0', fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.15rem 0.6rem', minWidth: '260px', maxWidth: '360px' }}>
      {rows.filter(([, v]) => v).map(([k, v]) => (
        <React.Fragment key={k}>
          <dt style={{ color: 'var(--text-muted)' }}>{k}</dt>
          <dd style={{ margin: 0, wordBreak: 'break-word' }}>{String(v)}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}
