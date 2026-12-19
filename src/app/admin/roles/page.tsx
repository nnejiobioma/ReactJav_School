'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Search, ShieldCheck, UserCog, X } from 'lucide-react';
import type { UserRole } from '@/types';
import AccessGuard from '@/components/auth/AccessGuard';
import { authedFetch } from '@/lib/supabase/client';
import styles from './roles.module.css';

interface Person {
  email: string;
  full_name: string;
  role: UserRole;
  created_at?: string;
}

interface LogEntry {
  at: string;
  by: string;
  email: string;
  from: UserRole;
  to: UserRole;
}

const ROLE_INFO: { role: UserRole; name: string; can: string }[] = [
  { role: 'student', name: 'Student', can: 'Takes courses, tests and tutoring.' },
  { role: 'instructor', name: 'Instructor', can: 'Instructor Studio, live sessions and tutoring attendance.' },
  { role: 'admin', name: 'Admin', can: 'Everything an instructor can, plus the registration desk and making instructors.' },
  { role: 'super_admin', name: 'Super admin', can: 'Everything, including giving and removing the admin roles.' },
];
const roleName = (r: UserRole) => ROLE_INFO.find((x) => x.role === r)?.name || r;
const HIGH: UserRole[] = ['admin', 'super_admin'];

export default function TeamRolesPage() {
  return (
    <AccessGuard level="admin" pageTitle="Team & roles">
      <TeamRoles />
    </AccessGuard>
  );
}

function TeamRoles() {
  const [me, setMe] = useState<{ email: string; role: UserRole } | null>(null);
  const [staff, setStaff] = useState<Person[]>([]);
  const [results, setResults] = useState<Person[] | null>(null);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [query, setQuery] = useState('');
  const [loadError, setLoadError] = useState('');
  const [notice, setNotice] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null);
  const [searching, setSearching] = useState(false);

  const load = useCallback(async (q = '') => {
    try {
      const res = await authedFetch(`/api/admin/roles${q ? `?q=${encodeURIComponent(q)}` : ''}`, { cache: 'no-store' });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setLoadError(body.error || 'Could not load the team.');
        return;
      }
      setLoadError('');
      setMe(body.me);
      setStaff(body.staff);
      setLog(body.log);
      if (q) setResults(body.results);
    } catch {
      setLoadError('Network error: could not load the team.');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (q.length < 2) {
      setNotice({ tone: 'error', text: 'Type at least 2 letters of a name or email.' });
      return;
    }
    setSearching(true);
    await load(q);
    setSearching(false);
  };

  const change = async (person: Person, role: UserRole): Promise<boolean> => {
    const giving = HIGH.includes(role) || HIGH.includes(person.role);
    const question = `Change ${person.full_name} (${person.email}) from ${roleName(person.role)} to ${roleName(role)}?${
      giving ? '\n\nThis changes admin access to the whole site.' : ''
    }`;
    if (!window.confirm(question)) return false;
    try {
      const res = await authedFetch('/api/admin/roles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: person.email, role }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setNotice({ tone: 'error', text: body.error || 'Could not change the role.' });
        return false;
      }
      setStaff(body.staff);
      setLog(body.log);
      setResults((list) => list && list.map((p) => (p.email === person.email ? body.person : p)));
      setNotice({ tone: 'ok', text: `${person.full_name} is now ${roleName(role)}. It applies the next time they open or refresh the site.` });
      return true;
    } catch {
      setNotice({ tone: 'error', text: 'Network error: the role was not changed.' });
      return false;
    }
  };

  if (loadError) {
    return (
      <main className={styles.page}>
        <section className={styles.card}>
          <h1 className={styles.title}>Team & roles</h1>
          <p className={styles.lead}>{loadError}</p>
          <div>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => load()}>Try again</button>
          </div>
        </section>
      </main>
    );
  }

  if (!me) {
    return (
      <main className={styles.page}>
        <p className={styles.lead} role="status">Loading the team…</p>
      </main>
    );
  }

  const isSuper = me.role === 'super_admin';
  /** Roles this admin may give to this person (none if they may not change them at all). */
  const allowed = (p: Person): UserRole[] => {
    if (p.email === me.email) return [];
    if (isSuper) return ['student', 'instructor', 'admin', 'super_admin'];
    return HIGH.includes(p.role) ? [] : ['student', 'instructor'];
  };

  return (
    <main className={styles.page}>
      <header>
        <h1 className={styles.title}><UserCog size={26} aria-hidden="true" /> Team & roles</h1>
        <p className={styles.lead}>
          Give a role to someone who already has an account on the site. If they don’t have one yet, ask them to sign up as a student first.
          {isSuper ? ' As a super admin you can give any role.' : ' As an admin you can make someone an instructor; only a super admin can give the admin roles.'}
        </p>
      </header>

      {notice && (
        <p role="status" className={notice.tone === 'ok' ? styles.noticeOk : styles.noticeError}>
          <span>{notice.text}</span>
          <button type="button" className={styles.dismiss} aria-label="Dismiss message" onClick={() => setNotice(null)}><X size={14} /></button>
        </p>
      )}

      <section className={styles.card} aria-labelledby="find-title">
        <h2 id="find-title" className={styles.sectionTitle}>Find a person</h2>
        <form className={styles.searchRow} onSubmit={onSearch} role="search">
          <label htmlFor="person-search" className={styles.srOnly}>Name or email</label>
          <input
            id="person-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name or email, for example tina@…"
            autoComplete="off"
            className={styles.input}
          />
          <button type="submit" className="btn btn-primary btn-sm" disabled={searching}>
            <Search size={15} aria-hidden="true" />
            <span>{searching ? 'Searching…' : 'Search'}</span>
          </button>
        </form>
        {results && (
          results.length === 0 ? (
            <p className={styles.muted}>No account matches “{query.trim()}”. They may need to create an account first.</p>
          ) : (
            <PeopleTable people={results} me={me.email} allowed={allowed} onChange={change} testId="search-results" />
          )
        )}
      </section>

      <section className={styles.card} aria-labelledby="team-title">
        <h2 id="team-title" className={styles.sectionTitle}>Current team ({staff.length})</h2>
        {staff.length === 0 ? (
          <p className={styles.muted}>No staff yet.</p>
        ) : (
          <PeopleTable people={staff} me={me.email} allowed={allowed} onChange={change} testId="staff" />
        )}
      </section>

      <section className={styles.card} aria-labelledby="roles-title">
        <h2 id="roles-title" className={styles.sectionTitle}>What each role can do</h2>
        <dl className={styles.roleList}>
          {ROLE_INFO.map((r) => (
            <div key={r.role}>
              <dt>{r.name}</dt>
              <dd>{r.can}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.card} aria-labelledby="log-title">
        <h2 id="log-title" className={styles.sectionTitle}><ShieldCheck size={18} aria-hidden="true" /> Recent changes</h2>
        {log.length === 0 ? (
          <p className={styles.muted}>No role changes yet.</p>
        ) : (
          <ul className={styles.log} data-testid="role-log">
            {log.map((e, i) => (
              <li key={`${e.at}-${i}`}>
                <span>{new Date(e.at).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                <span><strong>{e.email}</strong>: {roleName(e.from)} → {roleName(e.to)}, by {e.by}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

function PeopleTable({ people, me, allowed, onChange, testId }: {
  people: Person[];
  me: string;
  allowed: (p: Person) => UserRole[];
  onChange: (p: Person, role: UserRole) => Promise<boolean>;
  testId: string;
}) {
  return (
    <ul className={styles.people} data-testid={testId}>
      {people.map((p) => (
        <PersonRow key={p.email} person={p} isMe={p.email === me} roles={allowed(p)} onChange={onChange} />
      ))}
    </ul>
  );
}

function PersonRow({ person, isMe, roles, onChange }: {
  person: Person;
  isMe: boolean;
  roles: UserRole[];
  onChange: (p: Person, role: UserRole) => Promise<boolean>;
}) {
  const [choice, setChoice] = useState<UserRole>(person.role);
  const [saving, setSaving] = useState(false);
  useEffect(() => setChoice(person.role), [person.role]);
  const selectId = `role-${person.email}`;

  return (
    <li className={styles.person}>
      <div className={styles.personText}>
        <span className={styles.name}>{person.full_name}{isMe && <span className={styles.you}> (you)</span>}</span>
        <span className={styles.muted}>{person.email}</span>
      </div>
      <span className={`${styles.badge} ${styles[`badge_${person.role}`] || ''}`}>{roleName(person.role)}</span>
      {roles.length === 0 ? (
        <span className={styles.muted}>{isMe ? 'You can’t change your own role' : 'Only a super admin can change this'}</span>
      ) : (
        <div className={styles.changeRow}>
          <label htmlFor={selectId} className={styles.srOnly}>New role for {person.full_name}</label>
          <select id={selectId} className={styles.input} value={choice} onChange={(e) => setChoice(e.target.value as UserRole)}>
            {roles.map((r) => <option key={r} value={r}>{roleName(r)}</option>)}
          </select>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={saving || choice === person.role}
            onClick={async () => {
              setSaving(true);
              const ok = await onChange(person, choice);
              if (!ok) setChoice(person.role);
              setSaving(false);
            }}
          >
            {saving ? 'Saving…' : 'Change role'}
          </button>
        </div>
      )}
    </li>
  );
}
