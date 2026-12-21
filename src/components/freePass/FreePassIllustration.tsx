import Link from 'next/link';

/** A pass ticket marked "Free for one month", with course cards and a certificate behind it. */
export default function FreePassIllustration({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 420 300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fp-ticket" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary, #2952cc)" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id="fp-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* Course cards behind the pass */}
      <g transform="rotate(-8 120 120)">
        <rect x="40" y="40" width="150" height="110" rx="14" fill="var(--bg-surface, #fff)" stroke="var(--border-subtle, #e2e8f0)" strokeWidth="2" />
        <rect x="56" y="58" width="60" height="10" rx="5" fill="var(--primary, #2952cc)" opacity="0.8" />
        <rect x="56" y="80" width="110" height="8" rx="4" fill="var(--text-muted, #94a3b8)" opacity="0.5" />
        <rect x="56" y="96" width="90" height="8" rx="4" fill="var(--text-muted, #94a3b8)" opacity="0.5" />
        <rect x="56" y="120" width="70" height="16" rx="8" fill="#10b981" opacity="0.85" />
      </g>
      <g transform="rotate(7 310 110)">
        <rect x="240" y="40" width="140" height="105" rx="14" fill="var(--bg-surface, #fff)" stroke="var(--border-subtle, #e2e8f0)" strokeWidth="2" />
        <circle cx="310" cy="80" r="20" fill="none" stroke="#f59e0b" strokeWidth="5" />
        <path d="M300 98 l-6 26 16 -8 16 8 -6 -26" fill="#f59e0b" />
        <rect x="262" y="128" width="96" height="7" rx="3.5" fill="var(--text-muted, #94a3b8)" opacity="0.5" />
      </g>

      {/* The pass */}
      <g transform="translate(70 120)">
        <path
          d="M0 16 a16 16 0 0 1 16 -16 h248 a16 16 0 0 1 16 16 v40 a18 18 0 0 0 0 36 v40 a16 16 0 0 1 -16 16 h-248 a16 16 0 0 1 -16 -16 v-40 a18 18 0 0 0 0 -36 z"
          fill="url(#fp-ticket)"
        />
        <path d="M200 10 V138" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="3" strokeDasharray="7 7" />
        <text x="24" y="38" fill="#ffffff" fillOpacity="0.85" fontSize="13" fontWeight="700" letterSpacing="2" fontFamily="inherit">
          REACTJAV PASS
        </text>
        <text x="24" y="78" fill="#ffffff" fontSize="30" fontWeight="800" fontFamily="inherit">
          Free for
        </text>
        <text x="24" y="112" fill="#ffffff" fontSize="30" fontWeight="800" fontFamily="inherit">
          one month
        </text>
        <text x="24" y="134" fill="#ffffff" fillOpacity="0.85" fontSize="13" fontWeight="600" fontFamily="inherit">
          Every course included
        </text>
        <circle cx="240" cy="74" r="28" fill="url(#fp-glow)" />
        <path d="M228 74 h22 M241 64 l10 10 -10 10" fill="none" stroke="#1f2937" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Sparkles */}
      <path d="M380 190 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6 z" fill="#fbbf24" />
      <path d="M40 210 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 z" fill="var(--primary, #2952cc)" opacity="0.7" />
      <path d="M215 22 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 z" fill="#7c3aed" opacity="0.7" />
    </svg>
  );
}

/** The pass picture as a link: it lifts on hover, and its label says where it goes. */
export function FreePassArtLink({ href, label, className, svgClassName }: { href: string; label: string; className?: string; svgClassName?: string }) {
  return (
    <Link href={href} className={className} aria-label={label} title={label}>
      <FreePassIllustration className={svgClassName} />
    </Link>
  );
}
