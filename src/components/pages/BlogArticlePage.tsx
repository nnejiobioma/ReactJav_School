'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Terminal,
  Sparkles,
  Clock,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  BookOpen,
  ArrowUpRight,
  Share2,
  Send,
} from 'lucide-react';
import { BlogPost, Course } from '@/types';

const LIST_ITEM = /^(\d+\.|-)\s+/;

const paragraphStyle: React.CSSProperties = {
  fontSize: '1.05rem',
  color: 'var(--blog-text-secondary)',
  lineHeight: 1.8,
};

/** A whole block that is just a picture: ![caption](src) */
const IMAGE_BLOCK = /^!\[([^\]]*)\]\(([^)\s]+)\)$/;
/** [text](link) inside a line */
const LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/;
/** Only web links and links within this site are made clickable. */
const safeHref = (href: string) => (/^https?:\/\//i.test(href) || /^\/(?!\/)/.test(href) ? href : null);
const safeImageSrc = (src: string) => (/^https?:\/\//i.test(src) || /^\/(?!\/)/.test(src) ? src : null);

/** Renders **bold**, *italics*, `code` and [links](https://...) inside a line of article text. */
function renderInline(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    const link = part.match(LINK);
    if (link) {
      const href = safeHref(link[2]);
      if (!href) return <React.Fragment key={i}>{link[1]}</React.Fragment>;
      const external = /^https?:/i.test(href);
      return (
        <a
          key={i}
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          style={{ color: 'var(--blog-accent-cyan)', textDecoration: 'underline', textUnderlineOffset: '2px' }}
        >
          {link[1]}
        </a>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={i} style={{ color: 'var(--blog-text)', fontWeight: 700 }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (/^\*[^*\s][^*]*\*$/.test(part)) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={i}
          style={{
            fontFamily: 'var(--font-mono), monospace',
            fontSize: '0.9em',
            background: 'var(--blog-surface-elevated)',
            border: '1px solid var(--blog-border)',
            borderRadius: '0.3rem',
            padding: '0.05rem 0.35rem',
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export default function AIBlogArticlePage({
  initialPost = null,
  initialRelatedCourses = [],
  initialOtherPosts = [],
}: {
  initialPost?: BlogPost | null;
  initialRelatedCourses?: Course[];
  initialOtherPosts?: BlogPost[];
}) {
  // Rendered on the server from the saved posts
  const post = initialPost;
  const relatedCourses = initialRelatedCourses;
  const otherPosts = initialOtherPosts;
  const [tldrOpen, setTldrOpen] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);


  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleShareUrl = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    }
  };

  if (!post) {
    return (
      <div
        style={{
          backgroundColor: 'var(--blog-bg)',
          color: 'var(--blog-text)',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        Loading article…
      </div>
    );
  }

  // Render content paragraphs and headings cleanly
  const contentBlocks = post.content.split('\n\n').map((block, idx) => {
    const trimmed = block.trim();
    if (trimmed.startsWith('#### ')) {
      return (
        <h3
          key={idx}
          style={{
            fontSize: '1.22rem',
            fontWeight: 800,
            color: 'var(--blog-accent-cyan)',
            marginTop: '1.75rem',
            marginBottom: '0.65rem',
          }}
        >
          {trimmed.replace('#### ', '')}
        </h3>
      );
    }
    if (trimmed.startsWith('### ')) {
      return (
        <h2
          key={idx}
          style={{
            fontSize: '1.5rem',
            fontWeight: 900,
            color: 'var(--blog-text)',
            marginTop: '2.25rem',
            marginBottom: '0.85rem',
            paddingBottom: '0.45rem',
            borderBottom: '1px solid var(--blog-border)',
          }}
        >
          {trimmed.replace('### ', '')}
        </h2>
      );
    }
    // Lines that each start with "> " form a quote, shown as a box (used for ready-to-copy prompts)
    const quoteLines = trimmed.split('\n').map((l) => l.trim());
    if (quoteLines.every((l) => l.startsWith('>'))) {
      return (
        <blockquote
          key={idx}
          style={{
            ...paragraphStyle,
            margin: '0 0 1.25rem',
            padding: '0.9rem 1.1rem',
            background: 'var(--blog-surface)',
            border: '1px solid var(--blog-border)',
            borderLeft: '4px solid var(--blog-accent-cyan)',
            borderRadius: '0.5rem',
          }}
        >
          {renderInline(quoteLines.map((l) => l.replace(/^>\s?/, '')).join(' '))}
        </blockquote>
      );
    }
    // Lines that each start and end with "|" form a table; the second line ("|---|---|") separates the header
    const rows = trimmed.split('\n').map((l) => l.trim());
    if (rows.length >= 3 && rows.every((l) => l.startsWith('|') && l.endsWith('|')) && /^\|[\s:|-]+\|$/.test(rows[1])) {
      const cells = (l: string) => l.slice(1, -1).split('|').map((c) => c.trim());
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      const cellStyle = { padding: '0.55rem 0.75rem', borderBottom: '1px solid var(--blog-border)', textAlign: 'left' as const, verticalAlign: 'top' as const };
      return (
        <div key={idx} style={{ overflowX: 'auto', margin: '0 0 1.5rem', border: '1px solid var(--blog-border)', borderRadius: '0.6rem' }}>
          <table style={{ ...paragraphStyle, fontSize: '0.95rem', width: '100%', borderCollapse: 'collapse', margin: 0 }}>
            <thead style={{ background: 'var(--blog-surface)' }}>
              <tr>
                {head.map((c, i) => (
                  <th key={i} scope="col" style={{ ...cellStyle, fontWeight: 800 }}>{renderInline(c)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, ci) => (
                    <td key={ci} style={cellStyle}>{renderInline(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    const image = trimmed.match(IMAGE_BLOCK);
    if (image) {
      const src = safeImageSrc(image[2]);
      if (!src) return null;
      return (
        <figure key={idx} style={{ margin: '1.75rem 0' }}>
          <img
            src={src}
            alt={image[1]}
            loading="lazy"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              borderRadius: '0.6rem',
              border: '1px solid var(--blog-border)',
              background: 'var(--blog-surface)',
            }}
          />
          {image[1] && (
            <figcaption style={{ fontSize: '0.85rem', color: 'var(--blog-text-muted)', marginTop: '0.5rem', lineHeight: 1.5 }}>
              {image[1]}
            </figcaption>
          )}
        </figure>
      );
    }
    // Lines that each start with "1." or "-" form a list; anything before them stays a paragraph
    const lines = trimmed.split('\n').map((l) => l.trim()).filter(Boolean);
    const firstItem = lines.findIndex((l) => LIST_ITEM.test(l));
    if (firstItem >= 0 && lines.slice(firstItem).every((l) => LIST_ITEM.test(l))) {
      const ordered = /^\d+\./.test(lines[firstItem]);
      const items = lines.slice(firstItem).map((l) => l.replace(LIST_ITEM, ''));
      const ListTag = ordered ? 'ol' : 'ul';
      return (
        <div key={idx} style={{ marginBottom: '1.25rem' }}>
          {firstItem > 0 && (
            <p style={{ ...paragraphStyle, marginBottom: '0.6rem' }}>{renderInline(lines.slice(0, firstItem).join(' '))}</p>
          )}
          <ListTag style={{ ...paragraphStyle, margin: 0, paddingLeft: '1.4rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {items.map((item, i) => (
              <li key={i}>{renderInline(item)}</li>
            ))}
          </ListTag>
        </div>
      );
    }
    return (
      <p key={idx} style={{ ...paragraphStyle, marginBottom: '1.25rem', whiteSpace: 'pre-line' }}>
        {renderInline(trimmed)}
      </p>
    );
  });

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
        paddingTop: '3.5rem',
        paddingBottom: '6rem',
        transition: 'background-color 0.25s ease, color 0.25s ease',
      }}
    >
      <div className="container" style={{ maxWidth: '920px', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Back Navigation & Telemetry Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '2rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--blog-border)',
          }}
        >
          <Link
            href="/blog"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--blog-text)',
              textDecoration: 'none',
              fontSize: '0.8rem',
              fontWeight: 700,
              padding: '0.45rem 0.9rem',
              border: '1px solid var(--blog-border)',
              borderRadius: '0.35rem',
              background: 'var(--blog-surface)',
            }}
          >
            <ArrowLeft size={14} />
            <span>All articles</span>
          </Link>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontSize: '0.8125rem',
            }}
          >
            <button
              onClick={handleShareUrl}
              style={{
                background: 'var(--blog-surface)',
                border: '1px solid var(--blog-border)',
                color: 'var(--blog-text)',
                padding: '0.38rem 0.75rem',
                borderRadius: '0.3rem',
                fontSize: '0.8125rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              <Share2 size={12} />
              <span>{copiedUrl ? 'Link copied' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Category & Tags */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <span
            style={{
              background: 'var(--blog-btn-bg)',
              color: 'var(--blog-btn-text)',
              padding: '0.28rem 0.75rem',
              borderRadius: '0.25rem',
              fontSize: '0.75rem',
              fontWeight: 800,
              textTransform: 'uppercase',
            }}
          >
            {post.category}
          </span>
          {post.tags.map((tag) => (
            <span
              key={tag}
              style={{
                background: 'var(--blog-surface)',
                border: '1px solid var(--blog-border)',
                color: 'var(--blog-text-secondary)',
                padding: '0.22rem 0.6rem',
                borderRadius: '0.25rem',
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '0.8125rem',
              }}
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Article Title & Subtitle */}
        <h1
          style={{
            fontSize: 'clamp(1.9rem, 4vw, 2.9rem)',
            fontWeight: 900,
            color: 'var(--blog-text)',
            lineHeight: 1.15,
            letterSpacing: '-0.025em',
            marginBottom: '1rem',
          }}
        >
          {post.title}
        </h1>

        <p
          style={{
            fontSize: '1.15rem',
            color: 'var(--blog-text-secondary)',
            lineHeight: 1.6,
            marginBottom: '1.75rem',
          }}
        >
          {post.subtitle}
        </p>

        {/* Author & Metadata Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            padding: '1rem 1.25rem',
            background: 'var(--blog-surface)',
            border: '1px solid var(--blog-border)',
            borderRadius: '0.5rem',
            marginBottom: '2rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <img
              src={post.author_avatar}
              alt={post.author_name}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '1.5px solid var(--blog-border-strong)',
              }}
            />
            <div>
              <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--blog-text)' }}>
                {post.author_name}
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--blog-text-muted)' }}>
                {post.author_role}
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              fontSize: '0.8125rem',
              color: 'var(--blog-text-secondary)',
            }}
          >
            <span>
              Published{' '}
              {new Date(post.published_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <span>•</span>
            <span
              style={{
                color: 'var(--blog-accent-cyan)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <Clock size={13} /> {post.reading_time_minutes} min read
            </span>
          </div>
        </div>

        {/* Hero Image */}
        <div
          style={{
            height: '340px',
            borderRadius: '0.65rem',
            overflow: 'hidden',
            border: '1px solid var(--blog-border)',
            marginBottom: '2.25rem',
          }}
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
        </div>

        {/* Interactive AI Neural TL;DR Summary Box */}
        {post.tldr && post.tldr.length > 0 && (
          <div
            style={{
              background: 'var(--blog-surface)',
              border: '1px solid var(--blog-accent-cyan)',
              borderRadius: '0.6rem',
              padding: '1.25rem 1.5rem',
              marginBottom: '2.25rem',
            }}
          >
            <button
              onClick={() => setTldrOpen(!tldrOpen)}
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                color: 'var(--blog-accent-cyan)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.82rem',
                fontWeight: 800,
                cursor: 'pointer',
                padding: 0,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={15} />
                <span>Key takeaways</span>
              </span>
              {tldrOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            {tldrOpen && (
              <ul
                style={{
                  margin: '1rem 0 0 0',
                  paddingLeft: '1.25rem',
                  color: 'var(--blog-text)',
                  fontSize: '0.95rem',
                  lineHeight: 1.65,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem',
                }}
              >
                {post.tldr.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Main Technical Article Content */}
        <div style={{ marginBottom: '2.5rem' }}>{contentBlocks}</div>

        {/* Copyable Code / Prompt Terminal Block */}
        {post.code_snippet && (
          <div
            style={{
              background: 'var(--blog-code-bg)',
              border: '1px solid var(--blog-border)',
              borderRadius: '0.6rem',
              overflow: 'hidden',
              marginBottom: '3rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.65rem 1.15rem',
                background: 'var(--blog-code-header)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.18)',
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '0.8125rem',
                color: '#10b981',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Terminal size={14} />
                <span>{post.code_snippet.label}</span>
              </span>
              <button
                onClick={() => handleCopyCode(post.code_snippet!.code)}
                style={{
                  background: '#ffffff',
                  color: '#000000',
                  border: 'none',
                  borderRadius: '0.25rem',
                  padding: '0.28rem 0.65rem',
                  fontFamily: 'var(--font-mono), monospace',
                  fontSize: '0.8125rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                {copiedCode ? (
                  <>
                    <Check size={12} /> COPIED
                  </>
                ) : (
                  <>
                    <Copy size={12} /> COPY SNIPPET
                  </>
                )}
              </button>
            </div>
            <pre
              style={{
                margin: 0,
                padding: '1.25rem',
                fontSize: '0.84rem',
                lineHeight: 1.6,
                color: 'var(--blog-code-text)',
                fontFamily: 'var(--font-mono), monospace',
                overflowX: 'auto',
              }}
            >
              <code>{post.code_snippet.code}</code>
            </pre>
          </div>
        )}

        {/* ================= RELATED AI COURSES CALLOUT ================= */}
        <div
          style={{
            background: 'var(--blog-surface)',
            border: '1px solid var(--blog-border-strong)',
            borderRadius: '0.75rem',
            padding: '2rem',
            marginBottom: '3rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.25rem',
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '0.8125rem',
                  color: 'var(--blog-accent-cyan)',
                  fontWeight: 700,
                }}
              >
                Build these skills
              </span>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--blog-text)', margin: '0.25rem 0 0 0' }}>
                Related ReactJav AI Courses
              </h3>
            </div>
            <Link
              href="/courses"
              style={{
                color: 'var(--blog-text)',
                fontSize: '0.8125rem',
                fontWeight: 700,
                textDecoration: 'underline',
              }}
            >
              View all courses &rarr;
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
              gap: '1rem',
            }}
          >
            {relatedCourses.map((course) => (
              <Link
                key={course.id}
                href={`/courses/${course.slug}`}
                style={{
                  background: 'var(--blog-card)',
                  border: '1px solid var(--blog-border)',
                  borderRadius: '0.5rem',
                  padding: '1.15rem',
                  textDecoration: 'none',
                  color: 'var(--blog-text)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div>
                  <span
                    style={{
                      fontSize: '0.8125rem',
                      color: 'var(--blog-accent-emerald)',
                      fontWeight: 700,
                    }}
                  >
                    {course.level} · {course.duration_weeks} weeks
                  </span>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--blog-text)', margin: '0.35rem 0' }}>
                    {course.title}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--blog-text-secondary)', margin: 0, lineHeight: 1.45 }}>
                    {course.outcome_hook}
                  </p>
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.8125rem',
                    fontWeight: 800,
                    color: 'var(--blog-accent-cyan)',
                  }}
                >
                  <BookOpen size={13} />
                  <span>View course</span>
                  <ArrowUpRight size={13} />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ================= MORE DISPATCHES ================= */}
        {otherPosts.length > 0 && (
          <div style={{ marginBottom: '3rem' }}>
            <h3
              style={{
                fontSize: '0.9rem',
                fontWeight: 800,
                color: 'var(--blog-text)',
                marginBottom: '1rem',
              }}
            >
              Keep reading
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
                gap: '1rem',
              }}
            >
              {otherPosts.map((p) => (
                <Link
                  key={p.id}
                  href={`/blog/${p.slug}`}
                  style={{
                    background: 'var(--blog-surface)',
                    border: '1px solid var(--blog-border)',
                    borderRadius: '0.5rem',
                    padding: '1.1rem',
                    textDecoration: 'none',
                    color: 'var(--blog-text)',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.8125rem',
                      color: 'var(--blog-accent-cyan)',
                      marginBottom: '0.35rem',
                    }}
                  >
                    {p.category}
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, lineHeight: 1.35 }}>
                    {p.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ================= NEWSLETTER SUBSCRIPTION ================= */}
        <div
          style={{
            background: 'var(--blog-surface)',
            border: '1px solid var(--blog-border)',
            borderRadius: '0.65rem',
            padding: '1.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.25rem',
          }}
        >
          <div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--blog-accent-emerald)', fontWeight: 700 }}>
              Weekly newsletter
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--blog-text)' }}>
              Get the weekly ReactJav AI newsletter
            </div>
          </div>
          {newsletterSubscribed ? (
            <span style={{ fontSize: '0.8rem', color: 'var(--blog-accent-emerald)' }}>
              You're subscribed.
            </span>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (newsletterEmail.trim()) setNewsletterSubscribed(true);
              }}
              style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  background: 'var(--blog-bg)',
                  border: '1px solid var(--blog-border)',
                  borderRadius: '0.35rem',
                  padding: '0.6rem 0.9rem',
                  color: 'var(--blog-text)',
                  fontSize: '0.82rem',
                }}
              />
              <button
                type="submit"
                style={{
                  background: 'var(--blog-btn-bg)',
                  color: 'var(--blog-btn-text)',
                  border: '1px solid var(--blog-border-strong)',
                  borderRadius: '0.35rem',
                  padding: '0.6rem 1.1rem',
                  fontSize: '0.8125rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <Send size={13} /> Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
