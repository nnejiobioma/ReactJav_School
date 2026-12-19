import React from 'react';
import s from './illustrations.module.css';

/**
 * The site's illustrations, drawn as SVG so they stay sharp, small and themeable.
 * They are decorative: the text around each one already says what it means,
 * so screen readers skip them.
 */

interface ArtProps {
  className?: string;
  style?: React.CSSProperties;
}

const svgProps = (viewBox: string, { className, style }: ArtProps) => ({
  viewBox,
  className: className ? `${s.art} ${className}` : s.art,
  style,
  'aria-hidden': true as const,
  focusable: 'false' as const,
  xmlns: 'http://www.w3.org/2000/svg',
});

/** A four-pointed sparkle centred on (x, y). */
function Sparkle({ x, y, r = 8, delay = 0 }: { x: number; y: number; r?: number; delay?: number }) {
  const d = `M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z`;
  return <path d={d} className={`${s.warm} ${s.twinkle}`} style={{ animationDelay: `${delay}s` }} />;
}

/** A five-pointed star centred on (cx, cy). */
function starPath(cx: number, cy: number, outer: number, inner: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
}

/* ------------------------------------------------------------------ */
/* Home page: a learner at a laptop, with an AI helper, progress and  */
/* a certificate floating around them.                                 */
/* ------------------------------------------------------------------ */
export function HeroLearnerArt(props: ArtProps) {
  const code = [
    { x: 222, w: 70, c: s.primaryLight },
    { x: 238, w: 120, c: s.dim },
    { x: 238, w: 84, c: s.warm },
    { x: 254, w: 100, c: s.dim },
    { x: 254, w: 64, c: s.green },
    { x: 238, w: 96, c: s.dim },
    { x: 222, w: 40, c: s.primaryLight },
  ];
  return (
    <svg {...svgProps('0 0 520 440', props)}>
      <ellipse cx="262" cy="236" rx="238" ry="190" className={s.soft} />
      <ellipse cx="262" cy="236" rx="160" ry="128" className={s.softer} />

      {/* Progress card */}
      <g className={s.floatSlow}>
        <rect x="206" y="72" width="156" height="50" rx="12" className={s.surface} />
        <rect x="220" y="85" width="64" height="7" rx="3.5" className={s.muted} />
        <circle cx="340" cy="88" r="8" className={s.green} />
        <path d="M336 88 l3 3 l5 -6" className={`${s.stroke} ${s.strokeWhite}`} strokeWidth="2.2" />
        <rect x="220" y="102" width="128" height="8" rx="4" className={s.line} />
        <rect x="220" y="102" width="128" height="8" rx="4" className={`${s.primary} ${s.barFill}`} />
      </g>

      {/* Laptop */}
      <rect x="196" y="150" width="254" height="172" rx="13" className={s.frame} />
      <rect x="206" y="160" width="234" height="148" rx="7" className={s.screen} />
      <circle cx="220" cy="173" r="3.5" className={s.coral} />
      <circle cx="232" cy="173" r="3.5" className={s.warm} />
      <circle cx="244" cy="173" r="3.5" className={s.green} />
      {code.map((l, i) => (
        <rect
          key={i}
          x={l.x}
          y={190 + i * 15}
          width={l.w}
          height="7"
          rx="3.5"
          className={`${l.c} ${s.codeLine}`}
          style={{ animationDelay: `${i * 0.45}s` }}
        />
      ))}
      <rect x="268" y="279" width="3" height="12" rx="1" className={`${s.primaryLight} ${s.cursor}`} />
      <path d="M176 322 H470 L460 338 H186 Z" className={s.mid} />

      {/* Learner */}
      <rect x="60" y="238" width="120" height="128" rx="22" className={s.mid} />
      <path d="M70 362 C70 300 86 268 120 268 C154 268 170 300 170 362 Z" className={s.primary} />
      <rect x="111" y="244" width="18" height="30" rx="8" className={s.skin1} />
      <circle cx="91" cy="226" r="6.5" className={s.skin1} />
      <circle cx="149" cy="226" r="6.5" className={s.skin1} />
      <circle cx="120" cy="222" r="30" className={s.skin1} />
      <g className={s.hair}>
        <circle cx="96" cy="206" r="14" />
        <circle cx="108" cy="195" r="15" />
        <circle cx="124" cy="191" r="16" />
        <circle cx="140" cy="199" r="14" />
        <circle cx="147" cy="211" r="10" />
        <circle cx="93" cy="219" r="8" />
      </g>
      <g className={s.blink}>
        <circle cx="110" cy="225" r="3" className={s.face} />
        <circle cx="131" cy="225" r="3" className={s.face} />
      </g>
      <path d="M110 237 Q120.5 246 131 237" className={`${s.stroke} ${s.strokeFace}`} strokeWidth="2.6" />
      <path d="M84 292 L98 346" className={`${s.stroke} ${s.strokePrimary}`} strokeWidth="18" />
      <path d="M156 292 L198 322" className={`${s.stroke} ${s.strokePrimary}`} strokeWidth="18" />
      <circle cx="206" cy="326" r="9" className={s.skin1} />

      {/* Desk */}
      <rect x="36" y="352" width="448" height="14" rx="7" className={s.mid} />
      <rect x="70" y="366" width="12" height="52" rx="5" className={s.mid} />
      <rect x="438" y="366" width="12" height="52" rx="5" className={s.mid} />
      <circle cx="102" cy="352" r="9" className={s.skin1} />

      {/* AI helper chat bubble */}
      <g className={s.float}>
        <rect x="22" y="70" width="150" height="58" rx="16" className={s.surface} />
        <path d="M128 126 L140 144 L146 126 Z" className={s.surfaceFill} />
        <circle cx="50" cy="99" r="15" className={s.primary} />
        <path d="M50 90 Q50 99 59 99 Q50 99 50 108 Q50 99 41 99 Q50 99 50 90 Z" className={s.white} />
        <g>
          <circle cx="82" cy="99" r="5.5" className={`${s.primary} ${s.dot}`} />
          <circle cx="100" cy="99" r="5.5" className={`${s.primary} ${s.dot}`} />
          <circle cx="118" cy="99" r="5.5" className={`${s.primary} ${s.dot}`} />
        </g>
      </g>

      {/* Certificate */}
      <g className={s.floatSlow} style={{ animationDelay: '-4s' }}>
        <rect x="376" y="36" width="124" height="88" rx="11" className={s.surface} />
        <rect x="390" y="51" width="68" height="8" rx="4" className={s.primary} />
        <rect x="390" y="68" width="94" height="6" rx="3" className={s.muted} />
        <rect x="390" y="80" width="72" height="6" rx="3" className={s.muted} />
        <path d="M466 112 L462 134 L472 128 L478 136 L480 112 Z" className={s.coral} />
        <circle cx="474" cy="106" r="14" className={s.warm} />
        <path d={starPath(474, 106, 7, 3)} className={s.white} />
      </g>

      {/* Code badge */}
      <g className={s.float} style={{ animationDelay: '-1.5s' }}>
        <circle cx="474" cy="250" r="24" className={s.green} />
        <path d="M466 242 L458 250 L466 258 M482 242 L490 250 L482 258 M477 240 L471 260" className={`${s.stroke} ${s.strokeWhite}`} strokeWidth="3" />
      </g>

      <Sparkle x={190} y={52} r={9} />
      <Sparkle x={34} y={196} r={7} delay={1} />
      <Sparkle x={500} y={170} r={6} delay={2} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Tutoring page: a live video lesson between a tutor and a child.     */
/* ------------------------------------------------------------------ */
export function TutoringCallArt(props: ArtProps) {
  return (
    <svg {...svgProps('0 0 420 380', props)}>
      <defs>
        <clipPath id="il-tile-tutor"><rect x="56" y="104" width="150" height="128" rx="10" /></clipPath>
        <clipPath id="il-tile-learner"><rect x="214" y="104" width="150" height="128" rx="10" /></clipPath>
      </defs>
      <ellipse cx="210" cy="206" rx="200" ry="168" className={s.soft} />

      {/* Call window */}
      <rect x="40" y="64" width="340" height="270" rx="18" className={s.surface} />
      <circle cx="62" cy="84" r="4" className={s.coral} />
      <circle cx="75" cy="84" r="4" className={s.warm} />
      <circle cx="88" cy="84" r="4" className={s.green} />
      <rect x="296" y="74" width="68" height="22" rx="11" className={s.warmSoft} />
      <circle cx="311" cy="85" r="5" className={`${s.coral} ${s.pulse}`} />
      <text x="322" y="89.5" fontSize="12" className={`${s.label} ${s.coral}`}>LIVE</text>

      {/* Tutor tile */}
      <rect x="56" y="104" width="150" height="128" rx="10" className={s.mid} />
      <g clipPath="url(#il-tile-tutor)">
        <path d="M84 240 C84 196 100 184 131 184 C162 184 178 196 178 240 Z" className={s.primary} />
        <rect x="123" y="164" width="16" height="24" rx="7" className={s.skin2} />
        <circle cx="131" cy="148" r="25" className={s.skin2} />
        <path d="M106 146 C104 116 158 116 156 146 C150 132 112 132 106 146 Z" className={s.hair} />
        <g className={s.blink}>
          <circle cx="122" cy="150" r="2.6" className={s.face} />
          <circle cx="140" cy="150" r="2.6" className={s.face} />
        </g>
        <circle cx="122" cy="150" r="7.5" className={`${s.stroke} ${s.strokeFace}`} strokeWidth="2" />
        <circle cx="140" cy="150" r="7.5" className={`${s.stroke} ${s.strokeFace}`} strokeWidth="2" />
        <path d="M129.5 150 H132.5" className={`${s.stroke} ${s.strokeFace}`} strokeWidth="2" />
        <path d="M123 162 Q131 169 139 162" className={`${s.stroke} ${s.strokeFace}`} strokeWidth="2.4" />
        <path d="M104 148 C102 112 160 112 158 148" className={`${s.stroke} ${s.strokeFace}`} strokeWidth="4" />
        <rect x="99" y="141" width="9" height="16" rx="4" className={s.face} />
        <rect x="154" y="141" width="9" height="16" rx="4" className={s.face} />
        <path d="M105 156 Q108 170 121 169" className={`${s.stroke} ${s.strokeFace}`} strokeWidth="2.6" />
        <g className={s.wave}>
          <path d="M168 214 L184 176" className={`${s.stroke} ${s.strokePrimary}`} strokeWidth="13" />
          <circle cx="186" cy="168" r="8.5" className={s.skin2} />
        </g>
      </g>

      {/* Learner tile */}
      <rect x="214" y="104" width="150" height="128" rx="10" className={s.warmSoft} />
      <g clipPath="url(#il-tile-learner)">
        <path d="M246 240 C246 202 260 192 289 192 C318 192 332 202 332 240 Z" className={s.green} />
        <rect x="282" y="172" width="15" height="24" rx="7" className={s.skin3} />
        <circle cx="264" cy="136" r="11" className={s.hair} />
        <circle cx="314" cy="136" r="11" className={s.hair} />
        <circle cx="289" cy="158" r="25" className={s.skin3} />
        <path d="M264 154 C262 128 316 128 314 154 C306 140 272 140 264 154 Z" className={s.hair} />
        <g className={s.blink} style={{ animationDelay: '-2s' }}>
          <circle cx="280" cy="160" r="2.8" className={s.face} />
          <circle cx="298" cy="160" r="2.8" className={s.face} />
        </g>
        <path d="M280 170 Q289 180 298 170 Z" className={s.face} />
      </g>

      {/* Shared code with blocks */}
      <rect x="56" y="242" width="308" height="76" rx="10" className={s.screen} />
      <rect x="70" y="256" width="66" height="18" rx="6" className={s.warm} />
      <rect x="142" y="256" width="92" height="18" rx="6" className={s.primaryLight} />
      <rect x="84" y="284" width="80" height="18" rx="6" className={s.green} />
      <rect x="170" y="284" width="58" height="18" rx="6" className={`${s.coral} ${s.slideIn}`} />
      <rect x="236" y="286" width="3" height="14" rx="1" className={`${s.primaryLight} ${s.cursor}`} />

      {/* Encouragement bubble */}
      <g className={s.float}>
        <rect x="8" y="18" width="122" height="40" rx="14" className={s.primary} />
        <path d="M34 56 L30 72 L48 56 Z" className={s.primary} />
        <text x="22" y="43" fontSize="14" className={`${s.label} ${s.white}`}>Great job!</text>
      </g>

      {/* Star badge */}
      <g className={s.floatSlow}>
        <circle cx="388" cy="44" r="24" className={s.warm} />
        <path d={starPath(388, 44, 12, 5)} className={s.white} />
      </g>

      <Sparkle x={24} y={300} r={8} delay={0.5} />
      <Sparkle x={404} y={250} r={6} delay={1.5} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Small drawings for empty and waiting screens.                       */
/* ------------------------------------------------------------------ */

/** Sign in needed: an open door with light coming through and a key. */
export function SignInArt(props: ArtProps) {
  return (
    <svg {...svgProps('0 0 240 180', props)}>
      <circle cx="120" cy="92" r="80" className={s.soft} />
      <ellipse cx="120" cy="166" rx="62" ry="7" className={s.mid} />
      <rect x="78" y="34" width="84" height="132" rx="8" className={s.frame} />
      <rect x="86" y="42" width="68" height="124" rx="4" className={s.warmSoft} />
      <path d="M86 42 L128 52 L128 160 L86 166 Z" className={s.primary} />
      <circle cx="120" cy="106" r="4.5" className={s.warm} />
      <g className={s.float}>
        <circle cx="182" cy="66" r="12" className={`${s.stroke} ${s.strokeWarm}`} strokeWidth="6" />
        <path d="M194 66 H220 M212 66 V76 M220 66 V74" className={`${s.stroke} ${s.strokeWarm}`} strokeWidth="6" />
      </g>
      <Sparkle x={42} y={60} r={8} />
      <Sparkle x={200} y={128} r={6} delay={1.2} />
    </svg>
  );
}

/** No courses yet: an open book with a seedling growing from it. */
export function EmptyCoursesArt(props: ArtProps) {
  return (
    <svg {...svgProps('0 0 240 180', props)}>
      <circle cx="120" cy="96" r="78" className={s.soft} />
      <g className={s.sway}>
        <path d="M120 120 C120 96 120 82 120 64" className={`${s.stroke} ${s.strokeGreen}`} strokeWidth="5" />
        <path d="M120 88 C104 88 94 78 92 62 C108 62 118 72 120 88 Z" className={s.green} />
        <path d="M120 76 C134 76 146 66 148 50 C132 50 122 60 120 76 Z" className={s.green} />
      </g>
      <path d="M120 128 C100 114 72 112 44 118 L44 160 C72 154 100 156 120 168 Z" className={s.surface} />
      <path d="M120 128 C140 114 168 112 196 118 L196 160 C168 154 140 156 120 168 Z" className={s.surface} />
      <path d="M58 130 C76 127 92 128 106 134 M58 142 C76 139 92 140 106 146" className={`${s.stroke} ${s.strokeMuted}`} strokeWidth="4" />
      <path d="M134 134 C148 128 164 127 182 130 M134 146 C148 140 164 139 182 142" className={`${s.stroke} ${s.strokeMuted}`} strokeWidth="4" />
      <path d="M120 128 V168" className={`${s.stroke} ${s.strokePrimary}`} strokeWidth="3" />
      <Sparkle x={58} y={70} r={8} />
      <Sparkle x={184} y={84} r={6} delay={1} />
    </svg>
  );
}

/** Page not found: a signpost pointing different ways. */
export function NotFoundArt(props: ArtProps) {
  return (
    <svg {...svgProps('0 0 240 180', props)}>
      <circle cx="120" cy="92" r="80" className={s.soft} />
      <ellipse cx="120" cy="166" rx="56" ry="7" className={s.mid} />
      <rect x="114" y="40" width="12" height="126" rx="5" className={s.frame} />
      <g className={s.sway} style={{ animationDuration: '5s' }}>
        <path d="M126 52 H184 L198 64 L184 76 H126 Z" className={s.primary} />
        <rect x="136" y="61" width="38" height="6" rx="3" className={s.white} />
      </g>
      <g className={s.sway} style={{ animationDuration: '6s', animationDelay: '-2s' }}>
        <path d="M114 90 H58 L44 102 L58 114 H114 Z" className={s.warm} />
        <rect x="64" y="99" width="38" height="6" rx="3" className={s.white} />
      </g>
      <g className={s.float}>
        <circle cx="62" cy="50" r="20" className={s.surface} />
        <text x="54" y="59" fontSize="24" className={`${s.label} ${s.primary}`}>?</text>
      </g>
      <Sparkle x={196} y={120} r={7} delay={0.6} />
    </svg>
  );
}

/** No tutoring classes yet: a calendar and a clock. */
export function NoClassesArt(props: ArtProps) {
  const cells: Array<[number, number]> = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) cells.push([70 + c * 26, 78 + r * 24]);
  return (
    <svg {...svgProps('0 0 240 180', props)}>
      <circle cx="120" cy="92" r="80" className={s.soft} />
      <rect x="58" y="40" width="120" height="120" rx="12" className={s.surface} />
      <path d="M58 52 A12 12 0 0 1 70 40 H166 A12 12 0 0 1 178 52 V64 H58 Z" className={s.primary} />
      <rect x="80" y="32" width="8" height="18" rx="4" className={s.frame} />
      <rect x="148" y="32" width="8" height="18" rx="4" className={s.frame} />
      {cells.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="18" height="16" rx="4" className={i === 6 ? s.warm : s.line} />
      ))}
      <circle cx="176" cy="134" r="28" className={s.surface} />
      <circle cx="176" cy="134" r="22" className={s.softer} />
      <g className={s.spin}>
        <circle cx="176" cy="134" r="20" fill="none" />
        <path d="M176 134 V118" className={`${s.stroke} ${s.strokePrimary}`} strokeWidth="3.5" />
      </g>
      <g className={s.spinSlow}>
        <circle cx="176" cy="134" r="20" fill="none" />
        <path d="M176 134 H188" className={`${s.stroke} ${s.strokePrimary}`} strokeWidth="3.5" />
      </g>
      <circle cx="176" cy="134" r="3.5" className={s.primary} />
      <Sparkle x={40} y={70} r={7} />
    </svg>
  );
}
