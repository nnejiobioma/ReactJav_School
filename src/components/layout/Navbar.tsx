'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Route,
  GraduationCap,
  LayoutDashboard,
  Sparkles,
  UserCheck,
  ShieldCheck,
  ChevronDown,
  LogOut,
  Settings,
  Timer,
  Video,
  Terminal,
  CalendarCheck,
  Menu,
  X,
  ExternalLink,
  KeyRound,
  User,
  ArrowRight,
  Mail,
  Info,
  UserCog,
} from 'lucide-react';
import ThemeSelector from '@/components/theme/ThemeSelector';
import FreePassStrip from '@/components/freePass/FreePassStrip';
import { Profile, UserRole } from '@/types';
import { LocalDataService } from '@/lib/supabase/client';
/** Sign-out code (and the auth SDKs it uses) loads only when someone signs out. */
const signOutUser = async () => (await import('@/lib/firebase/auth')).signOutFirebase();

export default function Navbar() {
  const pathname = usePathname();
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showIntranetMenu, setShowIntranetMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const roleMenuRef = useRef<HTMLDivElement>(null);
  const intranetMenuRef = useRef<HTMLDivElement>(null);

  const loadUserData = () => {
    setCurrentUser(LocalDataService.getCurrentUser());
  };

  useEffect(() => {
    loadUserData();

    const handleStorage = () => {
      loadUserData();
    };
    window.addEventListener('storage', handleStorage);

    // Click outside listener for dropdown menus
    const handleClickOutside = (e: MouseEvent) => {
      if (roleMenuRef.current && !roleMenuRef.current.contains(e.target as Node)) {
        setShowRoleMenu(false);
      }
      if (intranetMenuRef.current && !intranetMenuRef.current.contains(e.target as Node)) {
        setShowIntranetMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('storage', handleStorage);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setShowRoleMenu(false);
    setShowIntranetMenu(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close the small-screen menu when the window becomes wide enough for the
  // full header (the same width as the .header-mobile-toggle media query)
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1241px)');
    const onChange = () => {
      if (wide.matches) setMobileMenuOpen(false);
    };
    onChange();
    wide.addEventListener('change', onChange);
    return () => wide.removeEventListener('change', onChange);
  }, []);


  const roleBadgeStyle = {
    student: 'badge-primary',
    instructor: 'badge-emerald',
    admin: 'badge-amber',
    super_admin: 'badge-purple',
  }[currentUser?.role || 'student'] || 'badge-primary';

  const isIntranetActive =
    pathname.startsWith('/intranet') ||
    pathname.startsWith('/cbt') ||
    pathname.startsWith('/live') ||
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/tutoring/attendance') ||
    pathname.startsWith('/instructor') ||
    pathname.startsWith('/admin/access');

  // The same rule as the intranet pages: staff, tutoring students, or a payment
  // approval that is still current (a pass stops at its end date)
  const hasIntranetAccess = Boolean(currentUser && LocalDataService.checkIntranetAccess(currentUser).hasAccess);

  const isAuthenticated = Boolean(currentUser && currentUser.id && currentUser.id !== 'guest');
  // Attendance is for 1-on-1 tutoring students and the staff who teach them
  const canSeeAttendance = Boolean(currentUser && (currentUser.tutoring_enrolled || currentUser.role !== 'student'));

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'var(--bg-glass)',
      borderBottom: '1px solid var(--border-subtle)',
      width: '100%',
    }}>
      <FreePassStrip />
      {/* Centered 3-Column Header Grid */}
      <div className="header-grid-container">
        {/* ================= COLUMN 1: BRAND LOGO ================= */}
        <div className="header-logo-container">
          <Link
            href="/"
            className="header-logo-link"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            {/*<div className="header-logo-icon">
              <GraduationCap size={56} color="#ffffff" />
            </div>*/}
            <span className="header-logo-text">
              React<span className="text-gradient">Jav</span>
            </span>
          </Link>
        </div>

        {/* ================= COLUMN 2: CENTERED PRIMARY NAVIGATION ================= */}
        <nav
          className="header-desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem',
            flexWrap: 'nowrap',
            minWidth: 0,
          }}
        >
          {/* Main Academic & Curriculum Pill Container */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'nowrap',
            gap: '0.25rem',
            background: 'var(--bg-surface)',
            padding: '0.35rem 0.5rem',
            borderRadius: '0.95rem',
            border: '1px solid var(--border-subtle)',
            boxShadow: 'var(--shadow-sm)',
          }}>
            <Link
              href="/courses"
              className="btn btn-sm"
              style={{
                background: pathname.startsWith('/courses') ? 'color-mix(in srgb, var(--primary) 12%, transparent)' : 'transparent',
                color: pathname.startsWith('/courses') ? 'var(--primary)' : 'var(--text-secondary)',
                fontSize: '0.84rem',
                padding: '0.48rem 0.75rem',
                fontWeight: 600,
                borderRadius: '0.7rem',
                gap: '0.4rem',
                display: 'inline-flex',
                alignItems: 'center',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <BookOpen size={15} />
              <span>Programmes</span>
            </Link>

            <Link
              href="/academy"
              className="btn btn-sm"
              style={{
                background: (pathname.startsWith('/academy') || pathname.startsWith('/tutoring')) ? 'color-mix(in srgb, var(--success) 14%, transparent)' : 'transparent',
                color: (pathname.startsWith('/academy') || pathname.startsWith('/tutoring')) ? 'var(--accent-emerald)' : 'var(--text-secondary)',
                fontSize: '0.84rem',
                padding: '0.48rem 0.75rem',
                fontWeight: 600,
                borderRadius: '0.7rem',
                gap: '0.4rem',
                display: 'inline-flex',
                alignItems: 'center',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <GraduationCap size={15} color="var(--accent-emerald)" />
              <span>Direct Tutoring</span>
              <span className="badge badge-emerald" style={{ fontSize: '0.8125rem', padding: '0.08rem 0.35rem', flexShrink: 0 }}>
                1-on-1
              </span>
            </Link>

            <Link
              href="/blog"
              className="btn btn-sm"
              style={{
                background: pathname.startsWith('/blog') ? 'color-mix(in srgb, var(--primary) 12%, transparent)' : 'transparent',
                color: pathname.startsWith('/blog') ? 'var(--primary)' : 'var(--text-secondary)',
                fontSize: '0.84rem',
                padding: '0.48rem 0.75rem',
                fontWeight: 600,
                borderRadius: '0.7rem',
                gap: '0.4rem',
                display: 'inline-flex',
                alignItems: 'center',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <Terminal size={15} color="var(--accent-cyan)" />
              <span>Blog</span>
            </Link>

            <Link
              href="/about"
              className="btn btn-sm"
              style={{
                background: pathname === '/about' ? 'color-mix(in srgb, var(--primary) 12%, transparent)' : 'transparent',
                color: pathname === '/about' ? 'var(--primary)' : 'var(--text-secondary)',
                fontSize: '0.84rem',
                padding: '0.48rem 0.75rem',
                fontWeight: 600,
                borderRadius: '0.7rem',
                gap: '0.4rem',
                display: 'inline-flex',
                alignItems: 'center',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <span>About</span>
            </Link>

            <Link
              href="/contact"
              className="btn btn-sm"
              style={{
                background: pathname === '/contact' ? 'color-mix(in srgb, var(--primary) 12%, transparent)' : 'transparent',
                color: pathname === '/contact' ? 'var(--primary)' : 'var(--text-secondary)',
                fontSize: '0.84rem',
                padding: '0.48rem 0.75rem',
                fontWeight: 600,
                borderRadius: '0.7rem',
                gap: '0.4rem',
                display: 'inline-flex',
                alignItems: 'center',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <span>Contact</span>
            </Link>
          </div>

          {hasIntranetAccess && (
            <>
              <div style={{ width: '1px', height: '28px', background: 'var(--border-subtle)', margin: '0 0.25rem' }} />

              {/* Collapsed Campus Intranet Dropdown */}
              <div ref={intranetMenuRef} style={{ position: 'relative', flexShrink: 0 }}>
                <button
                  onClick={() => setShowIntranetMenu(!showIntranetMenu)}
                  className="btn btn-sm"
                  style={{
                    background: isIntranetActive ? 'color-mix(in srgb, var(--primary) 16%, transparent)' : 'var(--bg-surface)',
                    color: isIntranetActive ? 'var(--primary)' : 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '0.84rem',
                    padding: '0.48rem 0.85rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    borderRadius: '0.85rem',
                    border: isIntranetActive ? '1px solid color-mix(in srgb, var(--primary) 35%, transparent)' : '1px solid var(--border-subtle)',
                    boxShadow: 'var(--shadow-sm)',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                  title="Campus Intranet Portal & Resources"
                >
              <ShieldCheck size={17} color={currentUser?.admin_granted || currentUser?.tutoring_enrolled || currentUser?.role !== 'student' ? 'var(--accent-emerald)' : 'var(--accent-amber)'} />
              <span>Campus Intranet</span>
              <ChevronDown
                size={14}
                color="var(--text-muted)"
                style={{
                  transform: showIntranetMenu ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s ease'
                }}
              />
            </button>

            {showIntranetMenu && (
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 0.6rem)',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '320px',
                background: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-accent)',
                borderRadius: '0.95rem',
                padding: '0.6rem',
                boxShadow: 'var(--shadow-lg)',
                zIndex: 250,
                animation: 'fadeIn 0.15s ease',
              }}>
                <div style={{
                  padding: '0.4rem 0.75rem 0.5rem',
                  borderBottom: '1px solid var(--border-subtle)',
                  marginBottom: '0.35rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Campus Intranet Portal
                  </span>
                  <span className={currentUser?.admin_granted || currentUser?.tutoring_enrolled || currentUser?.role !== 'student' ? 'badge badge-emerald' : 'badge badge-amber'} style={{ fontSize: '0.8125rem', padding: '0.08rem 0.35rem' }}>
                    {currentUser?.admin_granted || currentUser?.tutoring_enrolled || currentUser?.role !== 'student' ? 'Clearance Active' : 'Restricted'}
                  </span>
                </div>

                <Link
                  href="/intranet"
                  onClick={() => setShowIntranetMenu(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '0.55rem',
                    color: pathname === '/intranet' ? 'var(--primary)' : 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    background: pathname === '/intranet' ? 'color-mix(in srgb, var(--primary) 12%, transparent)' : 'transparent',
                    marginBottom: '0.15rem',
                  }}
                >
                  <ShieldCheck size={18} color="var(--primary)" />
                  <div>
                    <span style={{ display: 'block', fontWeight: 700 }}>Intranet Home</span>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Official campus news, bulletins & clearance</span>
                  </div>
                </Link>

                <Link
                  href="/dashboard"
                  onClick={() => setShowIntranetMenu(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '0.55rem',
                    color: pathname.startsWith('/dashboard') ? 'var(--primary)' : 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    background: pathname.startsWith('/dashboard') ? 'color-mix(in srgb, var(--primary) 12%, transparent)' : 'transparent',
                    marginBottom: '0.15rem',
                  }}
                >
                  <LayoutDashboard size={18} color="var(--primary)" />
                  <div>
                    <span style={{ display: 'block', fontWeight: 700 }}>Student Dashboard</span>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Enrolled courses, stats & study records</span>
                  </div>
                </Link>

                <Link
                  href="/intranet/ide"
                  onClick={() => setShowIntranetMenu(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '0.55rem',
                    color: pathname.startsWith('/intranet/ide') ? 'var(--accent-emerald)' : 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    background: pathname.startsWith('/intranet/ide') ? 'color-mix(in srgb, var(--success) 12%, transparent)' : 'transparent',
                    marginBottom: '0.15rem',
                  }}
                >
                  <Terminal size={18} color="var(--accent-emerald)" />
                  <div>
                    <span style={{ display: 'block', fontWeight: 700 }}>IDE Sandbox</span>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Browser code execution & engineering pods</span>
                  </div>
                </Link>

                <Link
                  href="/cbt"
                  onClick={() => setShowIntranetMenu(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '0.55rem',
                    color: pathname.startsWith('/cbt') ? 'var(--accent-amber)' : 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    background: pathname.startsWith('/cbt') ? 'color-mix(in srgb, var(--warning) 12%, transparent)' : 'transparent',
                    marginBottom: '0.15rem',
                  }}
                >
                  <Timer size={18} color="var(--accent-amber)" />
                  <div>
                    <span style={{ display: 'block', fontWeight: 700 }}>CBT Examination Hub</span>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Timed proctored tests & certifications</span>
                  </div>
                </Link>

                <Link
                  href="/live"
                  onClick={() => setShowIntranetMenu(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '0.55rem',
                    color: pathname.startsWith('/live') ? 'var(--accent-pink)' : 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    background: pathname.startsWith('/live') ? 'color-mix(in srgb, var(--primary) 12%, transparent)' : 'transparent',
                    marginBottom: '0.15rem',
                  }}
                >
                  <Video size={18} color="var(--accent-pink)" />
                  <div>
                    <span style={{ display: 'block', fontWeight: 700 }}>Live Audio/Video Studio</span>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Real-time voice & screen share rooms</span>
                  </div>
                </Link>

                {canSeeAttendance && (
                <Link
                  href="/tutoring/attendance"
                  onClick={() => setShowIntranetMenu(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '0.55rem',
                    color: pathname.startsWith('/tutoring/attendance') ? 'var(--accent-emerald)' : 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    background: pathname.startsWith('/tutoring/attendance') ? 'color-mix(in srgb, var(--success) 12%, transparent)' : 'transparent',
                    marginBottom: '0.15rem',
                  }}
                >
                  <CalendarCheck size={18} color="var(--accent-emerald)" />
                  <div>
                    <span style={{ display: 'block', fontWeight: 700 }}>Tutoring Attendance</span>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Classes confirmed by student and tutor</span>
                  </div>
                </Link>
                )}

                {(currentUser?.role === 'instructor' || currentUser?.role === 'admin' || currentUser?.role === 'super_admin') && (
                  <Link
                    href="/instructor"
                    onClick={() => setShowIntranetMenu(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.55rem 0.75rem',
                      borderRadius: '0.55rem',
                      color: pathname.startsWith('/instructor') ? 'var(--accent-emerald)' : 'var(--text-primary)',
                      textDecoration: 'none',
                      fontSize: '0.85rem',
                      borderTop: '1px solid var(--border-subtle)',
                      marginTop: '0.25rem',
                      paddingTop: '0.55rem',
                      background: pathname.startsWith('/instructor') ? 'color-mix(in srgb, var(--success) 14%, transparent)' : 'transparent',
                    }}
                  >
                    <GraduationCap size={18} color="var(--accent-emerald)" />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <span style={{ fontWeight: 700 }}>Instructor Studio</span>
                        <span className="badge badge-emerald" style={{ fontSize: '0.8125rem', padding: '0.08rem 0.35rem' }}>Faculty</span>
                      </div>
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Curricula builder, course management & attendance</span>
                    </div>
                  </Link>
                )}

                {(currentUser?.role === 'admin' || currentUser?.role === 'super_admin') && (
                  <Link
                    href="/admin/access"
                    onClick={() => setShowIntranetMenu(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.55rem 0.75rem',
                      borderRadius: '0.55rem',
                      color: pathname.startsWith('/admin/access') ? 'var(--accent-amber)' : 'var(--text-primary)',
                      textDecoration: 'none',
                      fontSize: '0.85rem',
                      borderTop: '1px solid var(--border-subtle)',
                      marginTop: '0.25rem',
                      paddingTop: '0.55rem',
                      background: pathname.startsWith('/admin/access') ? 'color-mix(in srgb, var(--warning) 12%, transparent)' : 'transparent',
                    }}
                  >
                    <UserCheck size={18} color="var(--accent-amber)" />
                    <div>
                      <span style={{ display: 'block', fontWeight: 700 }}>Registrar Clearance Desk</span>
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Tuition verification & admissions</span>
                    </div>
                  </Link>
                )}
                {(currentUser?.role === 'admin' || currentUser?.role === 'super_admin') && (
                  <Link
                    href="/admin/roles"
                    onClick={() => setShowIntranetMenu(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.55rem 0.75rem',
                      borderRadius: '0.55rem',
                      color: pathname.startsWith('/admin/roles') ? 'var(--primary)' : 'var(--text-primary)',
                      textDecoration: 'none',
                      fontSize: '0.85rem',
                      background: pathname.startsWith('/admin/roles') ? 'color-mix(in srgb, var(--primary) 12%, transparent)' : 'transparent',
                    }}
                  >
                    <UserCog size={18} color="var(--primary)" />
                    <div>
                      <span style={{ display: 'block', fontWeight: 700 }}>Team & roles</span>
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Make someone an instructor or admin</span>
                    </div>
                  </Link>
                )}
                {(currentUser?.role === 'admin' || currentUser?.role === 'super_admin') && (
                  <Link
                    href="/admin/feedback"
                    onClick={() => setShowIntranetMenu(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.55rem 0.75rem',
                      borderRadius: '0.55rem',
                      color: pathname.startsWith('/admin/feedback') ? 'var(--primary)' : 'var(--text-primary)',
                      textDecoration: 'none',
                      fontSize: '0.85rem',
                      background: pathname.startsWith('/admin/feedback') ? 'color-mix(in srgb, var(--primary) 12%, transparent)' : 'transparent',
                    }}
                  >
                    <Mail size={18} color="var(--primary)" />
                    <div>
                      <span style={{ display: 'block', fontWeight: 700 }}>Learner feedback</span>
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Problems and ideas sent by learners</span>
                    </div>
                  </Link>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </nav>

        {/* ================= COLUMN 3: RIGHT ACTIONS & PROMINENT LOGIN SECTION ================= */}
        <div style={{
          justifySelf: 'end',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          flexShrink: 0,
        }}>


          {/* 2. Theme Toggle */}
          <ThemeSelector />

          {/* 3. ACTIVE USER PROFILE & PERSONA SWITCHER */}
          {currentUser && currentUser.id !== 'guest' ? (
            <div ref={roleMenuRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className="btn btn-secondary btn-sm header-persona-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.42rem 0.85rem',
                  borderRadius: '0.95rem',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-surface)',
                  cursor: 'pointer',
                }}
                title="Current Session Profile • Click to switch role"
              >
                <div style={{ position: 'relative' }}>
                  <img
                    src={currentUser?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                    alt={currentUser?.full_name || 'User'}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '1.5px solid var(--border-subtle)',
                    }}
                  />
                  <span style={{
                    position: 'absolute',
                    bottom: '-1px',
                    right: '-1px',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--success-strong)',
                    border: '1.5px solid var(--bg-surface)',
                  }} />
                </div>
                <div className="header-persona-details" style={{ textAlign: 'left', lineHeight: 1.15 }}>
                  <span className="header-persona-name" style={{ fontSize: '0.82rem', fontWeight: 700, display: 'block', color: 'var(--text-primary)' }}>
                    {currentUser?.full_name?.split(' ')[0] || 'Demo User'}
                  </span>
                  <span className={`badge ${roleBadgeStyle} header-persona-badge`} style={{ fontSize: '0.8125rem', padding: '0.08rem 0.35rem' }}>
                    {currentUser?.role || 'student'}
                  </span>
                </div>
                <span className="header-persona-chevron">
                  <ChevronDown size={14} color="var(--text-muted)" style={{ transform: showRoleMenu ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </span>
              </button>

            {/* Dropdown Menu */}
            {showRoleMenu && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 'calc(100% + 0.6rem)',
                  width: '240px',
                  background: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--border-accent)',
                  borderRadius: '0.875rem',
                  padding: '0.5rem',
                  boxShadow: 'var(--shadow-lg)',
                  zIndex: 250,
                  animation: 'fadeIn 0.2s ease',
                }}
              >
                <div style={{
                  padding: '0.5rem 0.75rem',
                  borderBottom: '1px solid var(--border-subtle)',
                  marginBottom: '0.4rem',
                }}>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>
                    Active Persona Session
                  </p>
                  <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.2rem', marginBottom: '0.35rem' }}>
                    {currentUser?.full_name}
                  </p>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0 }}>
                    {currentUser?.email}
                  </p>

                  {/* Intranet Clearance Pill */}
                  <div style={{
                    marginTop: '0.5rem',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '0.4rem',
                    background: currentUser?.tutoring_enrolled || currentUser?.admin_granted || currentUser?.role !== 'student'
                      ? 'color-mix(in srgb, var(--success) 15%, transparent)'
                      : currentUser?.subscription_status === 'pending_approval'
                        ? 'color-mix(in srgb, var(--warning) 15%, transparent)'
                        : 'color-mix(in srgb, var(--text-primary) 5%, transparent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.8125rem',
                  }}>
                    <span style={{ color: 'var(--text-muted)' }}>Intranet:</span>
                    <span style={{
                      fontWeight: 600,
                      color: currentUser?.tutoring_enrolled || currentUser?.admin_granted || currentUser?.role !== 'student'
                        ? 'var(--success)'
                        : currentUser?.subscription_status === 'pending_approval'
                          ? 'var(--warning)'
                          : 'var(--text-secondary)'
                    }}>
                      {currentUser?.tutoring_enrolled
                        ? 'Tutoring Scholar (Active)'
                        : currentUser?.role !== 'student'
                          ? 'Faculty Access'
                          : currentUser?.admin_granted
                            ? 'Granted & Active'
                            : currentUser?.subscription_status === 'pending_approval'
                              ? 'Awaiting Clearance'
                              : 'Not Subscribed'}
                    </span>
                  </div>
                </div>


                <div style={{
                  borderTop: '1px solid var(--border-subtle)',
                  marginTop: '0.4rem',
                  paddingTop: '0.4rem',
                }}>
                  {/* Direct Edit Profile & Avatar Link */}
                  <Link
                    href="/profile"
                    onClick={() => setShowRoleMenu(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.48rem 0.75rem',
                      fontSize: '0.825rem',
                      color: pathname === '/profile' ? 'var(--primary)' : 'var(--text-primary)',
                      textDecoration: 'none',
                      borderRadius: '0.5rem',
                      fontWeight: 700,
                      background: pathname === '/profile' ? 'color-mix(in srgb, var(--primary) 16%, transparent)' : 'color-mix(in srgb, var(--primary) 8%, transparent)',
                      border: '1px solid var(--border-accent)',
                      marginBottom: '0.35rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <User size={14} color="var(--primary)" />
                      <span>Edit Profile & Avatar</span>
                    </div>
                    <ArrowRight size={12} color="var(--primary)" />
                  </Link>

                  {(currentUser?.role === 'instructor' || currentUser?.role === 'admin' || currentUser?.role === 'super_admin') && (
                    <Link
                      href="/instructor"
                      onClick={() => setShowRoleMenu(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.45rem 0.75rem',
                        fontSize: '0.825rem',
                        color: 'var(--accent-emerald)',
                        textDecoration: 'none',
                        borderRadius: '0.5rem',
                        fontWeight: 600,
                        background: 'color-mix(in srgb, var(--success) 10%, transparent)',
                        marginBottom: '0.3rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                        <GraduationCap size={14} color="var(--accent-emerald)" />
                        <span>Instructor Studio</span>
                      </div>
                      <ExternalLink size={12} />
                    </Link>
                  )}

                  {(currentUser?.role === 'admin' || currentUser?.role === 'super_admin') && (
                    <Link
                      href="/admin/access"
                      onClick={() => setShowRoleMenu(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.45rem 0.75rem',
                        fontSize: '0.825rem',
                        color: 'var(--accent-amber)',
                        textDecoration: 'none',
                        borderRadius: '0.5rem',
                        fontWeight: 600,
                        marginBottom: '0.3rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                        <UserCheck size={14} />
                        <span>Registrar Clearance Desk</span>
                      </div>
                      <ExternalLink size={12} />
                    </Link>
                  )}

                  <Link
                    href="/auth"
                    onClick={() => setShowRoleMenu(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.45rem 0.75rem',
                      fontSize: '0.825rem',
                      color: 'var(--primary)',
                      textDecoration: 'none',
                      borderRadius: '0.5rem',
                      fontWeight: 600,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <Settings size={14} />
                      <span>Full Auth & Login Portal</span>
                    </div>
                    <ExternalLink size={12} />
                  </Link>

                  <button
                    onClick={async () => {
                      await signOutUser();
                      setCurrentUser(null);
                      setShowRoleMenu(false);
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '0.5rem',
                      background: 'transparent',
                      color: 'var(--danger)',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.82rem',
                      textAlign: 'left',
                      fontWeight: 600,
                      marginTop: '0.2rem',
                    }}
                  >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
          ) : (
            <Link
              href="/auth"
              className="btn btn-primary btn-sm"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.45rem 0.95rem',
                borderRadius: '0.85rem',
                fontSize: '0.84rem',
                fontWeight: 600,
              }}
            >
              <KeyRound size={15} />
              <span>Sign In</span>
            </Link>
          )}

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="header-mobile-toggle"
            style={{
              display: 'none',
              background: 'transparent',
              border: '1px solid var(--border-subtle)',
              borderRadius: '0.5rem',
              padding: '0.45rem',
              color: 'var(--text-primary)',
              cursor: 'pointer',
            }}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* ================= MOBILE NAVIGATION DRAWER ================= */}
      {mobileMenuOpen && (
        <div className="header-mobile-drawer" style={{
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '1.25rem 1.25rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          boxShadow: 'var(--shadow-lg)',
          maxHeight: 'calc(100dvh - 5.5rem)',
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
        }}>
          {/* Mobile User Profile & Persona Card */}
          <div style={{
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-accent)',
            borderRadius: '1rem',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}>
            {currentUser && currentUser.id !== 'guest' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                      src={currentUser?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                      alt={currentUser?.full_name || 'User'}
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '1.5px solid var(--border-subtle)',
                      }}
                    />
                    <div>
                      <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', display: 'block', lineHeight: 1.2 }}>
                        {currentUser?.full_name || 'User'}
                      </span>
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                        {currentUser?.email}
                      </span>
                    </div>
                  </div>
                  <span className={`badge ${roleBadgeStyle}`} style={{ fontSize: '0.8125rem', padding: '0.15rem 0.45rem' }}>
                    {currentUser?.role || 'student'}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.35rem' }}>
                  <Link
                    href="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1, justifyContent: 'center', gap: '0.45rem', fontSize: '0.82rem' }}
                  >
                    <User size={14} />
                    <span>Edit Profile</span>
                  </Link>

                  <button
                    onClick={async () => {
                      await signOutUser();
                      setCurrentUser(null);
                      setMobileMenuOpen(false);
                    }}
                    className="btn btn-secondary btn-sm"
                    style={{ color: 'var(--danger)', justifyContent: 'center', gap: '0.45rem', fontSize: '0.82rem' }}
                  >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '0.5rem 0' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  Sign in to access your course progress and campus intranet.
                </p>
                <Link
                  href="/auth"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn btn-primary btn-sm"
                  style={{ width: '100%', justifyContent: 'center', gap: '0.5rem' }}
                >
                  <KeyRound size={15} />
                  <span>Sign In / Register</span>
                </Link>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Academic Offerings
            </span>
            <Link href="/courses" className="mobile-nav-link touch-target" aria-current={pathname.startsWith('/courses') ? 'page' : undefined}>
              <BookOpen size={17} /> Programmes
            </Link>
            <Link href="/career-paths" className="mobile-nav-link touch-target" aria-current={pathname.startsWith('/career-paths') ? 'page' : undefined}>
              <Route size={17} /> Career Paths
            </Link>
            <Link href="/academy" className="mobile-nav-link touch-target" aria-current={pathname.startsWith('/academy') ? 'page' : undefined} style={{ color: 'var(--accent-emerald)' }}>
              <GraduationCap size={17} /> Direct Tutoring (1-on-1)
            </Link>
            <Link href="/blog" className="mobile-nav-link touch-target" aria-current={pathname.startsWith('/blog') ? 'page' : undefined}>
              <Terminal size={17} color="var(--accent-cyan)" /> Blog
            </Link>
            <Link href="/about" className="mobile-nav-link touch-target" aria-current={pathname === '/about' ? 'page' : undefined}>
              <Info size={17} /> About ReactJav
            </Link>
            <Link href="/contact" className="mobile-nav-link touch-target" aria-current={pathname === '/contact' ? 'page' : undefined}>
              <Mail size={17} /> Contact Admissions
            </Link>
          </div>

          {hasIntranetAccess && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Campus Intranet & Tools
              </span>
              <Link href="/intranet" className="mobile-nav-link touch-target">
                <ShieldCheck size={17} /> Campus Intranet
              </Link>
              <Link href="/dashboard" className="mobile-nav-link touch-target">
                <LayoutDashboard size={17} /> Student Dashboard
              </Link>
              <Link href="/intranet/ide" className="mobile-nav-link touch-target">
                <Terminal size={17} /> IDE Sandbox
              </Link>
              <Link href="/cbt" className="mobile-nav-link touch-target">
                <Timer size={17} /> CBT Exams
              </Link>
              <Link href="/live" className="mobile-nav-link touch-target">
                <Video size={17} /> Live Studios
              </Link>
              {canSeeAttendance && (
                <Link href="/tutoring/attendance" className="mobile-nav-link touch-target" style={{ color: 'var(--accent-emerald)' }}>
                  <CalendarCheck size={17} /> Tutoring Attendance
                </Link>
              )}
            </div>
          )}

          {(currentUser?.role === 'super_admin' || currentUser?.role === 'admin' || currentUser?.role === 'instructor') && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Faculty & Administration
              </span>
              {(currentUser?.role === 'instructor' || currentUser?.role === 'admin' || currentUser?.role === 'super_admin') && (
                <Link
                  href="/instructor"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobile-nav-link touch-target"
                  style={{ color: 'var(--accent-emerald)', background: 'color-mix(in srgb, var(--success) 12%, transparent)' }}
                >
                  <GraduationCap size={17} color="var(--accent-emerald)" /> Instructor Studio & Curricula
                </Link>
              )}
              {(currentUser?.role === 'super_admin' || currentUser?.role === 'admin') && (
                <Link
                  href="/admin/access"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobile-nav-link touch-target"
                  style={{ color: 'var(--accent-amber)' }}
                >
                  <UserCheck size={17} /> Registrar Clearance Desk
                </Link>
              )}
              {(currentUser?.role === 'super_admin' || currentUser?.role === 'admin') && (
                <Link
                  href="/admin/roles"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobile-nav-link touch-target"
                  style={{ color: 'var(--primary)' }}
                >
                  <UserCog size={17} /> Team & roles
                </Link>
              )}
              {(currentUser?.role === 'super_admin' || currentUser?.role === 'admin') && (
                <Link
                  href="/admin/feedback"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobile-nav-link touch-target"
                  style={{ color: 'var(--primary)' }}
                >
                  <Mail size={17} /> Learner feedback
                </Link>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
