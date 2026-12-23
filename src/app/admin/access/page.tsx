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
  Sparkles,
  Lock,
  GraduationCap,
  Download
} from 'lucide-react';
import { registrarSummary, registrarReportCsv, registrarRequestsCsv } from '@/lib/registrarStats';
import { Profile, IntranetAccessRequest, SubscriptionStatus, UserRole } from '@/types';
import { LocalDataService, authedFetch } from '@/lib/supabase/client';
import { accessEndsAt } from '@/lib/passes';
import AccessGuard from '@/components/auth/AccessGuard';
import RegistrarStudentCourses from '@/components/admin/RegistrarStudentCourses';
import FreePassAdminPanel from '@/components/freePass/FreePassAdminPanel';

export default function AdminAccessPage() {
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [requests, setRequests] = useState<IntranetAccessRequest[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'clearance' | 'students'>('clearance');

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

  // Metrics (same calculations as the statistics download)
  const stats = registrarSummary(requests);
  const pendingCount = stats.pending.count;

  // Statistics downloads, worked out from the full history at the moment you press the button
  const downloadCsv = (name: string, csv: string) => {
    const url = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name}-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const downloadReport = async () => {
    await LocalDataService.syncFromServer();
    downloadCsv('reactjav-registrar-report', registrarReportCsv(LocalDataService.getIntranetRequests()));
  };
  const downloadRequests = async () => {
    await LocalDataService.syncFromServer();
    downloadCsv('reactjav-access-requests', registrarRequestsCsv(LocalDataService.getIntranetRequests()));
  };
  // Newsletter sign-ups the site kept because Sender was not set up or did not answer
  const downloadNewsletterBackup = async () => {
    try {
      const res = await authedFetch('/api/newsletter?format=csv');
      if (!res.ok) throw new Error(String(res.status));
      downloadCsv('reactjav-newsletter-signups', (await res.text()).replace(/^﻿/, ''));
    } catch {
      alert('The newsletter sign-ups could not be downloaded. Please try again.');
    }
  };

  // Filtered requests
  const filteredRequests = requests.filter((r) => {
    const matchesStatus = filterStatus === 'all' || r.status === filterStatus;
    // A missing field (an old or incomplete record) must not break the whole desk
    const query = searchQuery.toLowerCase();
    const matchesSearch = [r.user_name, r.user_email, r.payment_reference].some((v) =>
      String(v ?? '').toLowerCase().includes(query)
    );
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

      </div>

      {activeTab === 'students' ? (
        <RegistrarStudentCourses requests={requests} onRevoke={handleRevoke} />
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

      <FreePassAdminPanel requests={requests} />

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
            ${stats.pending.amount.toLocaleString()} waiting for your bank check
          </span>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Active Students
            </span>
            <Users size={18} color="var(--accent-emerald)" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--success)' }}>
            {stats.active_students.total}
          </div>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            People with access running now: {stats.active_students.paid} paying, {stats.active_students.free_pass} on a free pass
          </span>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Tuition Received
            </span>
            <DollarSign size={18} color="var(--primary)" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            ${stats.tuition_received.toLocaleString()}
          </div>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            Approved payments only, all time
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
            {stats.applications.total}
          </div>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            All time: {stats.applications.by_status.approved} approved, {stats.applications.by_status.rejected} rejected, {stats.applications.by_status.revoked} revoked
          </span>
        </div>
      </div>

      {/* Statistics downloads for evaluation */}
      <div
        className="glass-card"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          padding: '1rem 1.25rem',
          borderRadius: '1rem',
          marginTop: '-1.25rem',
          marginBottom: '2.5rem',
        }}
      >
        <div style={{ minWidth: 0, flex: '1 1 320px' }}>
          <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>Statistics for evaluation</div>
          <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.2rem', lineHeight: 1.5 }}>
            Download the figures as a spreadsheet file at any time. They are worked out from the full history, month by month, so you can compare periods later.
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary btn-sm" onClick={downloadReport} style={{ gap: '0.4rem' }}>
            <Download size={15} aria-hidden="true" /> Monthly report (CSV)
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={downloadRequests}
            style={{ gap: '0.4rem' }}
            title="One row per request, with names and emails: keep this file private"
          >
            <Download size={15} aria-hidden="true" /> All requests (CSV)
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={downloadNewsletterBackup}
            style={{ gap: '0.4rem' }}
            title="Newsletter sign-ups kept on the site while Sender was not connected. Import this file into Sender, and keep it private."
          >
            <Download size={15} aria-hidden="true" /> Newsletter sign-ups not yet in Sender (CSV)
          </button>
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
                    {req.is_free_pass ? (
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'block' }}>
                        Free pass, claimed by the student
                      </span>
                    ) : req.kind === 'tutoring' && !req.amount_paid ? (
                      <TutoringRequestDetails details={req.details} />
                    ) : (
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'block' }}>
                        ${req.amount_paid} {req.kind === 'subscription' ? 'course pass' : 'tuition paid'}
                      </span>
                    )}
                    {accessEndsAt(req) && (
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'block' }}>
                        {new Date(accessEndsAt(req)!).getTime() > Date.now() ? 'Valid until' : 'Ended'}{' '}
                        {new Date(accessEndsAt(req)!).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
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
                    {req.status === 'active' && accessEndsAt(req) && new Date(accessEndsAt(req)!).getTime() <= Date.now() ? (
                      <span className="badge">{req.kind === 'subscription' ? 'Pass Ended' : 'Access Ended'}</span>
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
