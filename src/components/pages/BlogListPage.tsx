'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Terminal,
  Cpu,
  Search,
  Sparkles,
  Clock,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Plus,
  Edit3,
  Trash2,
  X,
  Code2,
  ShieldCheck,
  Briefcase,
  Rocket,
  Send,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { ACADEMY_AUTHOR, isSampleAuthor } from '@/lib/academyByline';
import { BlogPost, BlogCategory, Profile } from '@/types';
import { BLOG_CATEGORIES } from '@/data/blogPosts';
import { newestFirst } from '@/lib/blogPostsMerge';
import { LocalDataService, isAdmin } from '@/lib/supabase/client';
import { trackEvent } from '@/lib/analytics';

/** How long each featured article shows before the next one slides in */
const FEATURE_INTERVAL_MS = 8000;
/** The most articles the featured box takes turns showing */
const FEATURE_POOL_MAX = 5;
/** Articles kept for the grid below when there are few to show */
const FEATURE_GRID_MIN = 3;

export default function BlogListPage({ initialPosts }: { initialPosts: BlogPost[] }) {
  // Posts come from the server; faculty edits are saved there for every visitor
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All articles');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTldrIds, setExpandedTldrIds] = useState<Record<string, boolean>>({
    blog_ai_reasoning_agents_01: true,
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterAlready, setNewsletterAlready] = useState(false);
  const [newsletterBusy, setNewsletterBusy] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');
  // Spam checks: a hidden field people never fill in, and when the form was first used
  const [newsletterTrap, setNewsletterTrap] = useState('');
  const newsletterStartedAt = useRef(0);

  const subscribeToNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email || newsletterBusy) return;
    setNewsletterBusy(true);
    setNewsletterError('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          source: 'blog',
          website: newsletterTrap,
          started_at: newsletterStartedAt.current || Date.now(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setNewsletterAlready(!!data.already);
        setNewsletterSubscribed(true);
        if (!data.already) trackEvent('newsletter_signup', { place: 'blog' });
      } else {
        setNewsletterError(data.error || 'We could not sign you up just now. Please try again in a few minutes.');
      }
    } catch {
      setNewsletterError('No connection. Please check your internet and try again.');
    } finally {
      setNewsletterBusy(false);
    }
  };

  // Admin / Instructor Blog Editor Modal State
  const [showEditorModal, setShowEditorModal] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formSubtitle, setFormSubtitle] = useState('');
  const [formExcerpt, setFormExcerpt] = useState('');
  const [formCategory, setFormCategory] = useState<BlogCategory>('AI News & Frontier Models');
  const [formTags, setFormTags] = useState('');
  const [formTldr, setFormTldr] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formCodeLabel, setFormCodeLabel] = useState('');
  const [formCodeSnippet, setFormCodeSnippet] = useState('');
  const [formReadingTime, setFormReadingTime] = useState(5);
  const [formThumbnail, setFormThumbnail] = useState(
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1000&q=80'
  );
  const [formIsFeatured, setFormIsFeatured] = useState(false);

  // Featured box: which article shows, and what stops it from changing
  const [featureIndex, setFeatureIndex] = useState(0);
  const [featurePaused, setFeaturePaused] = useState(false);
  const [featureHeld, setFeatureHeld] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  // Change only while the box is on screen, so the page never jumps under a reader further down
  const [featureVisible, setFeatureVisible] = useState(true);
  const [featureBox, setFeatureBox] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!featureBox || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setFeatureVisible(entry.isIntersecting), { threshold: 0.35 });
    io.observe(featureBox);
    return () => io.disconnect();
  }, [featureBox]);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    LocalDataService.cacheBlogPosts(initialPosts);
    const user = LocalDataService.getCurrentUser();
    setCurrentUser(user);
    // Publish posts the old editor kept only in this browser
    if (isAdmin(user)) LocalDataService.publishLegacyBlogPosts();

    const handlePosts = () => setPosts(LocalDataService.getBlogPosts());
    const handleStorage = () => setCurrentUser(LocalDataService.getCurrentUser());
    window.addEventListener('reactjav-blog-updated', handlePosts);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('reactjav-blog-updated', handlePosts);
      window.removeEventListener('storage', handleStorage);
    };
  }, [initialPosts]);

  const canManageBlog = isAdmin(currentUser);

  const toggleTldr = (id: string) => {
    setExpandedTldrIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const openCreateModal = () => {
    setEditingPost(null);
    setFormTitle('');
    setFormSubtitle('');
    setFormExcerpt('');
    setFormCategory('AI News & Frontier Models');
    setFormTags('LLMs, AI Engineering, Prompting');
    setFormTldr(
      'Key takeaway 1: Core architectural insight.\nKey takeaway 2: Practical workflow implementation.\nKey takeaway 3: Career and production impact.'
    );
    setFormContent(
      '### 1. Architectural Overview\n\nWrite your technical analysis here...\n\n### 2. Implementation Blueprint\n\nExplain the step-by-step AI system design and verification metrics.'
    );
    setFormCodeLabel('AI_PIPELINE_CONFIG.ts // Technical Snippet');
    setFormCodeSnippet('// Optional code or prompt template\nconst model = "frontier-llm-v3";');
    setFormReadingTime(5);
    setFormThumbnail(
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80'
    );
    setFormIsFeatured(false);
    setSaveError(null);
    setShowEditorModal(true);
  };

  const openEditModal = (post: BlogPost) => {
    setEditingPost(post);
    setFormTitle(post.title);
    setFormSubtitle(post.subtitle);
    setFormExcerpt(post.excerpt);
    setFormCategory(post.category);
    setFormTags(post.tags.join(', '));
    setFormTldr(post.tldr.join('\n'));
    setFormContent(post.content);
    setFormCodeLabel(post.code_snippet?.label || '');
    setFormCodeSnippet(post.code_snippet?.code || '');
    setFormReadingTime(post.reading_time_minutes);
    setFormThumbnail(post.thumbnail_url);
    setFormIsFeatured(!!post.is_featured);
    setSaveError(null);
    setShowEditorModal(true);
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || isSaving) return;

    let slug = editingPost?.slug;
    if (!slug) {
      const base =
        formTitle
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') || 'post';
      slug = base;
      for (let n = 2; posts.some((p) => p.slug === slug); n++) slug = `${base}-${n}`;
    }

    const newPost: BlogPost = {
      id: editingPost?.id || `blog_ai_${Date.now()}`,
      slug,
      telemetry_id: editingPost?.telemetry_id || `SYS-DISPATCH-00${posts.length + 1}`,
      title: formTitle.trim(),
      subtitle: formSubtitle.trim() || formExcerpt.trim(),
      excerpt: formExcerpt.trim() || formSubtitle.trim(),
      tldr: formTldr
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      content: formContent,
      code_snippet: formCodeSnippet.trim()
        ? {
            language: 'typescript',
            label: formCodeLabel.trim() || 'TERMINAL_SNIPPET.ts',
            code: formCodeSnippet,
          }
        : undefined,
      category: formCategory,
      tags: formTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      // Posts are bylined to the academy; an edit keeps the post's own byline
      author_name: editingPost && !isSampleAuthor(editingPost.author_name, editingPost.author_avatar) ? editingPost.author_name : ACADEMY_AUTHOR.name,
      author_role: editingPost && !isSampleAuthor(editingPost.author_name, editingPost.author_avatar) ? editingPost.author_role : ACADEMY_AUTHOR.role,
      author_avatar: editingPost && !isSampleAuthor(editingPost.author_name, editingPost.author_avatar) ? editingPost.author_avatar : ACADEMY_AUTHOR.avatar,
      published_at: editingPost?.published_at || new Date().toISOString(),
      reading_time_minutes: Number(formReadingTime) || 5,
      is_featured: formIsFeatured,
      thumbnail_url:
        formThumbnail.trim() ||
        'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1000&q=80',
      related_course_slugs: editingPost?.related_course_slugs || [
        'ai-prompting-and-data-annotation',
        'intro-to-large-language-models-llm',
        'coding-with-ai',
      ],
    };

    setIsSaving(true);
    setSaveError(null);
    const result = await LocalDataService.saveBlogPost(newPost);
    setIsSaving(false);
    if (!result.ok) {
      setSaveError(result.error || 'The post could not be saved.');
      return;
    }
    setPosts(result.posts);
    setShowEditorModal(false);
  };

  const handleDeletePost = async (id: string) => {
    if (!window.confirm('Delete this post for everyone?')) return;
    const result = await LocalDataService.deleteBlogPost(id);
    if (!result.ok) {
      window.alert(result.error || 'The post could not be deleted.');
      return;
    }
    setPosts(result.posts);
  };

  // Newest first, so a just-published article always leads the list
  const filteredPosts = newestFirst(posts).filter((post) => {
    const matchesCategory =
      selectedCategory === 'All articles' || post.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  // The featured box takes turns showing the pinned article, then the newest ones.
  const orderedPosts = [
    ...filteredPosts.filter((p) => p.is_featured),
    ...filteredPosts.filter((p) => !p.is_featured),
  ];
  const featurePool = orderedPosts.slice(
    0,
    Math.min(FEATURE_POOL_MAX, Math.max(1, orderedPosts.length - FEATURE_GRID_MIN))
  );
  const featurePoolKey = featurePool.map((p) => p.id).join('|');
  useEffect(() => {
    setFeatureIndex(0);
  }, [featurePoolKey]);
  const activeFeature = featureIndex < featurePool.length ? featureIndex : 0;
  const featuredPost = featurePool[activeFeature] || null;
  const rotating = featurePool.length > 1;
  const autoPlaying = rotating && !featurePaused && !featureHeld && !reduceMotion && featureVisible;
  const showFeature = (step: number) =>
    setFeatureIndex((i) => {
      const n = featurePool.length;
      const cur = i < n ? i : 0;
      return (((cur + step) % n) + n) % n;
    });
  const gridPosts = filteredPosts.filter((p) => !featurePool.some((f) => f.id === p.id));

  const getCategoryIcon = (cat: BlogCategory) => {
    switch (cat) {
      case 'AI News & Frontier Models':
        return <Cpu size={13} color="var(--blog-accent-cyan)" />;
      case 'Prompt Engineering & Workflows':
        return <Sparkles size={13} color="var(--blog-accent-emerald)" />;
      case 'AI Coding & Web Dev':
        return <Code2 size={13} color="var(--blog-accent-cyan)" />;
      case 'AI Ethics, Safety & RLHF':
        return <ShieldCheck size={13} color="var(--primary)" />;
      case 'AI Jobs & Careers':
        return <Briefcase size={13} color="var(--warning)" />;
      case 'AI Products & Tools':
        return <Rocket size={13} color="var(--blog-accent-emerald)" />;
      default:
        return <Terminal size={13} color="var(--blog-accent-cyan)" />;
    }
  };

  return (
    <div
      style={{
        backgroundColor: 'var(--blog-bg)',
        color: 'var(--blog-text)',
        minHeight: '100vh',
        width: '100vw',
        marginLeft: 'calc(50% - 50vw)',
        marginRight: 'calc(50% - 50vw)',
        marginTop: '-2rem',
        paddingTop: '4.5rem',
        paddingBottom: '6rem',
        position: 'relative',
        transition: 'background-color 0.25s ease, color 0.25s ease',
      }}
    >
      <div className="container" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* ================= HEADER ================= */}
        <header
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1.75rem',
          }}
        >
          <div style={{ maxWidth: '760px' }}>
            <h1
              style={{
                fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                fontWeight: 800,
                color: 'var(--blog-text)',
                lineHeight: 1.2,
                margin: 0,
              }}
            >
              Blog
            </h1>
            <p
              style={{
                fontSize: '1.05rem',
                color: 'var(--blog-text-secondary)',
                lineHeight: 1.55,
                margin: '0.5rem 0 0',
              }}
            >
              Guides and insights on large language models, prompt engineering, AI-assisted coding, RLHF data work and
              AI careers.
            </p>
          </div>

          {canManageBlog && (
            <button onClick={openCreateModal} className="btn btn-primary">
              <Plus size={16} />
              <span>New article</span>
            </button>
          )}
        </header>

        {/* ================= SEARCH & CATEGORY FILTER MATRIX ================= */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.15rem',
            padding: '1.25rem',
            background: 'var(--blog-surface)',
            border: '1px solid var(--blog-border)',
            borderRadius: '0.65rem',
            marginBottom: '3rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              background: 'var(--blog-bg)',
              border: '1px solid var(--blog-border)',
              borderRadius: '0.45rem',
              padding: '0.7rem 1rem',
            }}
          >
            <Search size={18} color="var(--blog-accent-cyan)" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, prompt templates, LLMs, RAG, coding or AI jobs"
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--blog-text)',
                fontSize: '0.88rem',
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--blog-text-muted)',
                  cursor: 'pointer',
                  fontSize: '0.8125rem',
                }}
              >
                Clear
              </button>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            {['All articles', ...BLOG_CATEGORIES].map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                    padding: '0.48rem 0.95rem',
                    borderRadius: '0.35rem',
                    background: active ? 'var(--blog-btn-bg)' : 'var(--blog-bg)',
                    color: active ? 'var(--blog-btn-text)' : 'var(--blog-text)',
                    border: active
                      ? '1px solid var(--blog-border-strong)'
                      : '1px solid var(--blog-border)',
                    fontSize: '0.8125rem',
                    fontWeight: active ? 800 : 600,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= FEATURED / PINNED HERO DISPATCH ================= */}
        {featuredPost && (
          <div
            ref={setFeatureBox}
            className="blog-feature"
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured articles"
            onMouseEnter={() => setFeatureHeld(true)}
            onMouseLeave={() => setFeatureHeld(false)}
            onFocus={() => setFeatureHeld(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFeatureHeld(false);
            }}
            style={{
              background: 'var(--blog-card)',
              border: '1px solid var(--blog-border)',
              borderRadius: '0.75rem',
              overflow: 'hidden',
              marginBottom: '3.5rem',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.5rem 1rem',
                padding: '0.65rem 1.25rem',
                background: 'var(--blog-surface-elevated)',
                borderBottom: '1px solid var(--blog-border)',
                fontSize: '0.8125rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                <span
                  className={autoPlaying ? 'blog-feature-live' : undefined}
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--blog-accent-cyan)',
                  }}
                />
                <span style={{ color: 'var(--blog-accent-cyan)', fontWeight: 700 }}>
                  Featured article
                </span>
                {rotating && (
                  <div className="blog-feature-controls">
                    <button
                      type="button"
                      className="blog-feature-btn"
                      onClick={() => showFeature(-1)}
                      aria-label="Previous featured article"
                      title="Previous"
                    >
                      <ChevronLeft size={14} aria-hidden="true" />
                    </button>
                    {featurePool.map((p, i) => (
                      <button
                        key={p.id}
                        type="button"
                        className={`blog-feature-dot${i === activeFeature ? ' is-active' : ''}`}
                        onClick={() => setFeatureIndex(i)}
                        aria-label={`Show featured article ${i + 1} of ${featurePool.length}: ${p.title}`}
                        aria-current={i === activeFeature ? 'true' : undefined}
                      />
                    ))}
                    <button
                      type="button"
                      className="blog-feature-btn"
                      onClick={() => showFeature(1)}
                      aria-label="Next featured article"
                      title="Next"
                    >
                      <ChevronRight size={14} aria-hidden="true" />
                    </button>
                    {!reduceMotion && (
                      <button
                        type="button"
                        className="blog-feature-btn"
                        onClick={() => setFeaturePaused((v) => !v)}
                        aria-label={featurePaused ? 'Start changing featured articles' : 'Stop changing featured articles'}
                        title={featurePaused ? 'Play' : 'Pause'}
                      >
                        {featurePaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
                      </button>
                    )}
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ color: 'var(--blog-text-muted)' }}>
                  {new Date(featuredPost.published_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                {canManageBlog && (
                  <button
                    onClick={() => openEditModal(featuredPost)}
                    style={{
                      background: 'transparent',
                      border: '1px solid var(--blog-border)',
                      color: 'var(--blog-text)',
                      padding: '0.2rem 0.55rem',
                      borderRadius: '0.25rem',
                      cursor: 'pointer',
                      fontSize: '0.8125rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                    }}
                  >
                    <Edit3 size={11} /> Edit
                  </button>
                )}
              </div>
            </div>

            {rotating && !reduceMotion && (
              <div className="blog-feature-progress" aria-hidden="true">
                <span
                  key={`${featuredPost.id}-${activeFeature}`}
                  onAnimationEnd={() => showFeature(1)}
                  style={{
                    animationDuration: `${FEATURE_INTERVAL_MS}ms`,
                    animationPlayState: autoPlaying ? 'running' : 'paused',
                  }}
                />
              </div>
            )}

            <div
              key={featuredPost.id}
              className="blog-feature-swap"
              aria-live={autoPlaying ? 'off' : 'polite'}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
              }}
            >
              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.25rem 0.7rem',
                      border: '1px solid var(--blog-border)',
                      borderRadius: '0.25rem',
                      fontSize: '0.8125rem',
                      color: 'var(--blog-text)',
                      marginBottom: '1rem',
                    }}
                  >
                    {getCategoryIcon(featuredPost.category)}
                    <span>{featuredPost.category}</span>
                  </div>

                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    style={{ textDecoration: 'none', color: 'var(--blog-text)' }}
                  >
                    <h2
                      style={{
                        fontSize: 'clamp(1.55rem, 2.6vw, 2.15rem)',
                        fontWeight: 900,
                        color: 'var(--blog-text)',
                        lineHeight: 1.2,
                        marginBottom: '0.85rem',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {featuredPost.title}
                    </h2>
                  </Link>

                  <p
                    style={{
                      fontSize: '0.98rem',
                      color: 'var(--blog-text-secondary)',
                      lineHeight: 1.65,
                      marginBottom: '1.25rem',
                    }}
                  >
                    {featuredPost.excerpt}
                  </p>

                  {/* Interactive AI TL;DR Summary Box */}
                  <div
                    style={{
                      background: 'var(--blog-surface)',
                      border: '1px solid var(--blog-accent-cyan)',
                      borderRadius: '0.5rem',
                      padding: '0.9rem 1.1rem',
                      marginBottom: '1.5rem',
                    }}
                  >
                    <button
                      onClick={() => toggleTldr(featuredPost.id)}
                      style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--blog-accent-cyan)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '0.8125rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        padding: 0,
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                        <Sparkles size={14} />
                        <span>Key takeaways</span>
                      </span>
                      {expandedTldrIds[featuredPost.id] ? (
                        <ChevronUp size={15} />
                      ) : (
                        <ChevronDown size={15} />
                      )}
                    </button>

                    {expandedTldrIds[featuredPost.id] && (
                      <ul
                        style={{
                          margin: '0.85rem 0 0 0',
                          paddingLeft: '1.15rem',
                          color: 'var(--blog-text)',
                          fontSize: '0.86rem',
                          lineHeight: 1.6,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.45rem',
                        }}
                      >
                        {featuredPost.tldr.map((point, idx) => (
                          <li key={idx} style={{ color: 'var(--blog-text-secondary)' }}>
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--blog-border)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                      src={featuredPost.author_avatar}
                      alt={featuredPost.author_name}
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '1px solid var(--blog-border-strong)',
                      }}
                    />
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--blog-text)' }}>
                        {featuredPost.author_name}
                      </div>
                      <div
                        style={{
                          fontSize: '0.8125rem',
                          color: 'var(--blog-text-muted)',
                        }}
                      >
                        <Clock size={11} style={{ display: 'inline', marginRight: '0.25rem' }} />
                        {featuredPost.reading_time_minutes} min read
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      background: 'var(--blog-btn-bg)',
                      color: 'var(--blog-btn-text)',
                      padding: '0.65rem 1.25rem',
                      borderRadius: '0.35rem',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      textDecoration: 'none',
                    }}
                  >
                    <span>Read article</span>
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>

              {/* Right Column: Terminal Code Preview & Visual */}
              <div
                style={{
                  background: 'var(--blog-surface)',
                  borderLeft: '1px solid var(--blog-border)',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    height: '200px',
                    borderRadius: '0.5rem',
                    overflow: 'hidden',
                    border: '1px solid var(--blog-border)',
                  }}
                >
                  <img
                    src={featuredPost.thumbnail_url}
                    alt={featuredPost.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: 'grayscale(30%) contrast(115%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.82) 100%)',
                      display: 'flex',
                      alignItems: 'flex-end',
                      padding: '0.85rem',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      {featuredPost.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            background: 'rgba(0,0,0,0.85)',
                            border: '1px solid rgba(255,255,255,0.35)',
                            color: '#ffffff',
                            padding: '0.18rem 0.55rem',
                            borderRadius: '0.2rem',
                            fontFamily: 'var(--font-mono), monospace',
                            fontSize: '0.8125rem',
                          }}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {featuredPost.code_snippet && (
                  <div
                    style={{
                      background: 'var(--blog-code-bg)',
                      border: '1px solid var(--blog-border)',
                      borderRadius: '0.5rem',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.45rem 0.85rem',
                        background: 'var(--blog-code-header)',
                        borderBottom: '1px solid rgba(255,255,255,0.14)',
                        fontFamily: 'var(--font-mono), monospace',
                        fontSize: '0.8125rem',
                        color: '#10b981',
                      }}
                    >
                      <span>{featuredPost.code_snippet.label}</span>
                      <button
                        onClick={() =>
                          handleCopyCode(featuredPost.id, featuredPost.code_snippet!.code)
                        }
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: '#ffffff',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          fontFamily: 'var(--font-mono), monospace',
                          fontSize: '0.8125rem',
                        }}
                      >
                        {copiedId === featuredPost.id ? (
                          <>
                            <Check size={12} color="#10b981" /> COPIED
                          </>
                        ) : (
                          <>
                            <Copy size={12} /> COPY
                          </>
                        )}
                      </button>
                    </div>
                    <pre
                      style={{
                        margin: 0,
                        padding: '0.9rem',
                        fontSize: '0.8125rem',
                        lineHeight: 1.5,
                        color: 'var(--blog-code-text)',
                        fontFamily: 'var(--font-mono), monospace',
                        overflowX: 'auto',
                        maxHeight: '190px',
                      }}
                    >
                      <code>{featuredPost.code_snippet.code}</code>
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= TECHNICAL DISPATCHES GRID ================= */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.5rem',
            borderBottom: '1px solid var(--blog-border)',
            paddingBottom: '0.75rem',
          }}
        >
          <span
            style={{
              fontSize: '0.82rem',
              fontWeight: 700,
              color: 'var(--blog-text)',
              letterSpacing: '0.06em',
            }}
          >
            Latest articles ({gridPosts.length})
          </span>
          <span
            style={{
              fontSize: '0.8125rem',
              color: 'var(--blog-text-muted)',
            }}
          >
            Newest first
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 360px), 1fr))',
            gap: '1.75rem',
            marginBottom: '4.5rem',
          }}
        >
          {gridPosts.map((post) => (
            <article
              key={post.id}
              className="blog-card-hover"
              style={{
                background: 'var(--blog-card)',
                border: '1px solid var(--blog-border)',
                borderRadius: '0.65rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div>
                {/* Top Card Telemetry Bar */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.55rem 1rem',
                    background: 'var(--blog-surface-elevated)',
                    borderBottom: '1px solid var(--blog-border)',
                    fontSize: '0.8125rem',
                    color: 'var(--blog-text-secondary)',
                  }}
                >
                  <span>{post.reading_time_minutes} min read</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {canManageBlog && (
                      <>
                        <button aria-label="Edit Post"
                          onClick={() => openEditModal(post)}
                          title="Edit Post"
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--blog-text)',
                            cursor: 'pointer',
                            padding: '0.1rem',
                          }}
                        >
                          <Edit3 size={12} />
                        </button>
                        <button aria-label="Delete Post"
                          onClick={() => handleDeletePost(post.id)}
                          title="Delete Post"
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--danger)',
                            cursor: 'pointer',
                            padding: '0.1rem',
                          }}
                        >
                          <Trash2 size={12} />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Thumbnail */}
                <Link
                  href={`/blog/${post.slug}`}
                  style={{ display: 'block', position: 'relative', height: '185px', overflow: 'hidden' }}
                >
                  <img
                    src={post.thumbnail_url}
                    alt={post.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: 'grayscale(25%) contrast(112%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '0.75rem',
                      left: '0.75rem',
                      background: 'var(--blog-bg)',
                      border: '1px solid var(--blog-border-strong)',
                      padding: '0.25rem 0.65rem',
                      borderRadius: '0.25rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.8125rem',
                      color: 'var(--blog-text)',
                      fontWeight: 700,
                    }}
                  >
                    {getCategoryIcon(post.category)}
                    <span>{post.category}</span>
                  </div>
                </Link>

                {/* Body */}
                <div style={{ padding: '1.35rem' }}>
                  <Link
                    href={`/blog/${post.slug}`}
                    style={{ textDecoration: 'none', color: 'var(--blog-text)' }}
                  >
                    <h3
                      style={{
                        fontSize: '1.2rem',
                        fontWeight: 800,
                        color: 'var(--blog-text)',
                        lineHeight: 1.32,
                        marginBottom: '0.65rem',
                      }}
                    >
                      {post.title}
                    </h3>
                  </Link>

                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--blog-text-secondary)',
                      lineHeight: 1.6,
                      marginBottom: '1rem',
                    }}
                  >
                    {post.excerpt}
                  </p>

                  {/* Interactive TL;DR Toggle */}
                  <div
                    style={{
                      background: 'var(--blog-surface)',
                      border: '1px solid var(--blog-border)',
                      borderRadius: '0.4rem',
                      padding: '0.6rem 0.8rem',
                      marginBottom: '0.85rem',
                    }}
                  >
                    <button
                      onClick={() => toggleTldr(post.id)}
                      style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--blog-accent-emerald)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '0.8125rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        padding: 0,
                      }}
                    >
                      <span>Key takeaways ({post.tldr.length})</span>
                      {expandedTldrIds[post.id] ? (
                        <ChevronUp size={14} />
                      ) : (
                        <ChevronDown size={14} />
                      )}
                    </button>

                    {expandedTldrIds[post.id] && (
                      <ul
                        style={{
                          margin: '0.65rem 0 0 0',
                          paddingLeft: '1rem',
                          fontSize: '0.8125rem',
                          color: 'var(--blog-text-secondary)',
                          lineHeight: 1.5,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.35rem',
                        }}
                      >
                        {post.tldr.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Tags */}
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    {post.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '0.8125rem',
                          fontFamily: 'var(--font-mono), monospace',
                          color: 'var(--blog-text-secondary)',
                          background: 'var(--blog-surface)',
                          border: '1px solid var(--blog-border)',
                          padding: '0.15rem 0.45rem',
                          borderRadius: '0.2rem',
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div
                style={{
                  padding: '0.9rem 1.35rem',
                  borderTop: '1px solid var(--blog-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'var(--blog-surface)',
                }}
              >
                <span
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--blog-text-muted)',
                  }}
                >
                  {new Date(post.published_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>

                <Link
                  href={`/blog/${post.slug}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    color: 'var(--blog-text)',
                    fontSize: '0.8125rem',
                    fontWeight: 800,
                    textDecoration: 'none',
                  }}
                >
                  <span>Read</span>
                  <ArrowUpRight size={14} color="var(--blog-accent-cyan)" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* ================= AI DISPATCH NEWSLETTER TERMINAL ================= */}
        <div
          style={{
            background: 'var(--blog-surface)',
            border: '1px solid var(--blog-border-strong)',
            borderRadius: '0.75rem',
            padding: '2.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '2rem',
            alignItems: 'center',
          }}
        >
          <div>
            <div
              style={{
                fontSize: '0.8125rem',
                color: 'var(--blog-accent-emerald)',
                fontWeight: 700,
                marginBottom: '0.5rem',
              }}
            >
              Weekly newsletter
            </div>
            <h3
              style={{
                fontSize: '1.65rem',
                fontWeight: 900,
                color: 'var(--blog-text)',
                margin: '0 0 0.6rem 0',
              }}
            >
              Get the weekly ReactJav AI newsletter
            </h3>
            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--blog-text-secondary)',
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              Practical breakdowns of LLMs, AI coding workflows, data annotation
              rubrics, and open AI roles sent straight to your inbox.
            </p>
          </div>

          <div>
            {newsletterSubscribed ? (
              <div
                role="status"
                style={{
                  padding: '1rem 1.25rem',
                  background: 'color-mix(in srgb, var(--success) 12%, transparent)',
                  border: '1px solid var(--blog-accent-emerald)',
                  borderRadius: '0.45rem',
                  color: 'var(--blog-text)',
                  fontSize: '0.84rem',
                  lineHeight: 1.6,
                }}
              >
                {newsletterAlready
                  ? 'You are already on the list. Look out for the weekly ReactJav AI newsletter.'
                  : 'Thank you, you are subscribed. Look out for the weekly ReactJav AI newsletter. If it does not arrive, check your spam folder.'}
              </div>
            ) : (
              <>
              <form
                onSubmit={subscribeToNewsletter}
                style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', position: 'relative' }}
              >
                {/* Hidden from people; spam bots fill it in */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={newsletterTrap}
                  onChange={(e) => setNewsletterTrap(e.target.value)}
                  style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', opacity: 0 }}
                />
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  maxLength={254}
                  value={newsletterEmail}
                  onFocus={() => {
                    if (!newsletterStartedAt.current) newsletterStartedAt.current = Date.now();
                  }}
                  onChange={(e) => {
                    if (!newsletterStartedAt.current) newsletterStartedAt.current = Date.now();
                    setNewsletterEmail(e.target.value);
                    if (newsletterError) setNewsletterError('');
                  }}
                  placeholder="you@example.com"
                  aria-invalid={!!newsletterError}
                  aria-describedby={newsletterError ? 'newsletter-error' : 'newsletter-note'}
                  style={{
                    flex: 1,
                    minWidth: '220px',
                    background: 'var(--blog-bg)',
                    border: '1px solid var(--blog-border)',
                    borderRadius: '0.4rem',
                    padding: '0.8rem 1rem',
                    color: 'var(--blog-text)',
                    fontSize: '0.86rem',
                  }}
                />
                <button
                  type="submit"
                  disabled={newsletterBusy}
                  style={{
                    background: 'var(--blog-btn-bg)',
                    color: 'var(--blog-btn-text)',
                    border: '1px solid var(--blog-border-strong)',
                    borderRadius: '0.4rem',
                    padding: '0.8rem 1.35rem',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    cursor: newsletterBusy ? 'wait' : 'pointer',
                    opacity: newsletterBusy ? 0.75 : 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  <Send size={14} />
                  <span>{newsletterBusy ? 'Subscribing…' : 'Subscribe'}</span>
                </button>
              </form>
              {newsletterError && (
                <p id="newsletter-error" role="alert" style={{ margin: '0.6rem 0 0', fontSize: '0.82rem', color: 'var(--danger, #dc2626)' }}>
                  {newsletterError}
                </p>
              )}
              <p id="newsletter-note" style={{ margin: '0.6rem 0 0', fontSize: '0.76rem', color: 'var(--blog-text-muted)', lineHeight: 1.5 }}>
                One email a week. You can unsubscribe at any time with the link in every email. See our{' '}
                <Link href="/privacy" style={{ color: 'inherit', textDecoration: 'underline' }}>Privacy Policy</Link>.
              </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ================= BLOG STUDIO EDITOR MODAL ================= */}
      {showEditorModal && (
        <div className="modal-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(8px)',
            zIndex: 999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <div
            style={{
              background: 'var(--blog-bg)',
              border: '1px solid var(--blog-border-strong)',
              borderRadius: '0.75rem',
              width: '100%',
              maxWidth: '780px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '2rem',
              color: 'var(--blog-text)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.5rem',
                paddingBottom: '0.85rem',
                borderBottom: '1px solid var(--blog-border)',
              }}
            >
              <span
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  color: 'var(--blog-accent-cyan)',
                }}
              >
                {editingPost ? 'Edit article' : 'New article'}
              </span>
              <button aria-label="Close editor"
                onClick={() => setShowEditorModal(false)}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--blog-border)',
                  color: 'var(--blog-text)',
                  borderRadius: '0.3rem',
                  padding: '0.3rem',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSavePost} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', marginBottom: '0.35rem' }}>
                  Article title *
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Building Autonomous AI Workflows with Function Calling"
                  style={{
                    width: '100%',
                    background: 'var(--blog-surface)',
                    border: '1px solid var(--blog-border)',
                    borderRadius: '0.35rem',
                    padding: '0.65rem 0.85rem',
                    color: 'var(--blog-text)',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', marginBottom: '0.35rem' }}>
                    Category
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as BlogCategory)}
                    style={{
                      width: '100%',
                      background: 'var(--blog-surface)',
                      border: '1px solid var(--blog-border)',
                      borderRadius: '0.35rem',
                      padding: '0.65rem 0.85rem',
                      color: 'var(--blog-text)',
                    }}
                  >
                    {BLOG_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', marginBottom: '0.35rem' }}>
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={formTags}
                    onChange={(e) => setFormTags(e.target.value)}
                    placeholder="LLMs, Prompt Engineering, AI Jobs"
                    style={{
                      width: '100%',
                      background: 'var(--blog-surface)',
                      border: '1px solid var(--blog-border)',
                      borderRadius: '0.35rem',
                      padding: '0.65rem 0.85rem',
                      color: 'var(--blog-text)',
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', marginBottom: '0.35rem' }}>
                  Excerpt / summary *
                </label>
                <textarea
                  rows={2}
                  required
                  value={formExcerpt}
                  onChange={(e) => setFormExcerpt(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'var(--blog-surface)',
                    border: '1px solid var(--blog-border)',
                    borderRadius: '0.35rem',
                    padding: '0.65rem 0.85rem',
                    color: 'var(--blog-text)',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', marginBottom: '0.35rem' }}>
                  Key takeaways (one per line)
                </label>
                <textarea
                  rows={3}
                  value={formTldr}
                  onChange={(e) => setFormTldr(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'var(--blog-surface)',
                    border: '1px solid var(--blog-border)',
                    borderRadius: '0.35rem',
                    padding: '0.65rem 0.85rem',
                    color: 'var(--blog-text)',
                    fontSize: '0.82rem',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', marginBottom: '0.35rem' }}>
                  Full article (supports ### headings and paragraphs) *
                </label>
                <textarea
                  rows={7}
                  required
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'var(--blog-surface)',
                    border: '1px solid var(--blog-border)',
                    borderRadius: '0.35rem',
                    padding: '0.65rem 0.85rem',
                    color: 'var(--blog-text)',
                    fontSize: '0.9rem',
                    lineHeight: 1.5,
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', marginBottom: '0.35rem' }}>
                  Optional code or prompt snippet
                </label>
                <textarea
                  rows={4}
                  value={formCodeSnippet}
                  onChange={(e) => setFormCodeSnippet(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'var(--blog-code-bg)',
                    border: '1px solid var(--blog-border)',
                    borderRadius: '0.35rem',
                    padding: '0.65rem 0.85rem',
                    color: '#10b981',
                    fontFamily: 'var(--font-mono), monospace',
                    fontSize: '0.8rem',
                  }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8125rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={formIsFeatured}
                    onChange={(e) => setFormIsFeatured(e.target.checked)}
                  />
                  <span>Pin as the featured article</span>
                </label>

                {saveError && (
                  <p role="alert" style={{ color: 'var(--danger)', fontSize: '0.8125rem', margin: 0 }}>
                    {saveError}
                  </p>
                )}
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button
                    type="button"
                    onClick={() => setShowEditorModal(false)}
                    style={{
                      background: 'transparent',
                      border: '1px solid var(--blog-border)',
                      color: 'var(--blog-text)',
                      padding: '0.65rem 1.2rem',
                      borderRadius: '0.35rem',
                      fontSize: '0.8125rem',
                      cursor: 'pointer',
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    style={{
                      opacity: isSaving ? 0.6 : 1,
                      background: 'var(--blog-btn-bg)',
                      border: '1px solid var(--blog-border-strong)',
                      color: 'var(--blog-btn-text)',
                      padding: '0.65rem 1.4rem',
                      borderRadius: '0.35rem',
                      fontSize: '0.8125rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {isSaving ? 'Saving…' : editingPost ? 'Update article' : 'Publish article'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
