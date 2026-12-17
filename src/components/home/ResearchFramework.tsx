'use client';

import { useId } from 'react';

/**
 * Research framework diagram shown in the About section.
 * A transit-style loop: Sense -> Assess -> Decide on the main line,
 * with a dashed feedback line returning to Sense.
 *
 * Every SVG element carries its light-mode colour as an attribute and the
 * theme-aware colour as a class, so it still renders correctly if a class
 * is ever missing. Placed via the `<!-- research-framework -->` marker in bio.md.
 */

const GOAL = 'Smart and Equitable Infrastructure Resilience';

const STATIONS = [
  { verb: 'Sense', title: 'Multimodal Situational Awareness', lines: ['Multimodal Situational', 'Awareness'] },
  { verb: 'Assess', title: 'System Reliability and Risk Analysis', lines: ['System Reliability and Risk', 'Analysis'] },
  { verb: 'Decide', title: 'Decision-Making under Uncertainty', lines: ['Decision-Making under', 'Uncertainty'] },
];

const SUMMARY =
  `Research framework toward ${GOAL}: ` +
  STATIONS.map((s) => `${s.verb} (${s.title})`).join(', then ') +
  ', with a feedback loop from Decide back to Sense.';

/* Shared colour classes (light value is also set as an attribute on each element). */
const C = {
  card: 'fill-white dark:fill-neutral-900',
  cardStroke: 'stroke-neutral-200 dark:stroke-neutral-800',
  dot: 'fill-neutral-400/30',
  ink: 'fill-primary',
  muted: 'fill-neutral-600',
  line: 'stroke-primary',
  gold: 'stroke-accent',
  goldStrong: 'stroke-accent-dark',
  halo: 'fill-accent/20',
  core: 'fill-accent-dark',
  label: 'fill-[#8a6a30] dark:fill-accent',
};

function Chevron({ d, gold = false }: { d: string; gold?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={gold ? '#b8914d' : '#1e293b'}
      className={gold ? C.goldStrong : C.line}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Station({ cx, cy, halo, ring, core }: { cx: number; cy: number; halo: number; ring: number; core: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={halo} fill="#d4a562" fillOpacity={0.18} className={C.halo} />
      <circle cx={cx} cy={cy} r={ring} fill="#ffffff" stroke="#1e293b" strokeWidth={2.5} className={`${C.card} ${C.line}`} />
      <circle cx={cx} cy={cy} r={core} fill="#b8914d" className={C.core} />
    </g>
  );
}

function DotGrid({ id }: { id: string }) {
  return (
    <pattern id={id} width={16} height={16} patternUnits="userSpaceOnUse">
      <circle cx={2} cy={2} r={1} fill="#94a3b8" fillOpacity={0.22} className={C.dot} />
    </pattern>
  );
}

/* ---------- Wide layout (md and up): stations along a horizontal line ---------- */
function WideDiagram({ uid }: { uid: string }) {
  const xs = [119, 356, 593];
  const dots = `rf-dots-wide-${uid}`;
  const titleId = `rf-title-wide-${uid}`;
  return (
    <svg viewBox="0 0 712 252" role="img" aria-labelledby={titleId} className="hidden md:block w-full h-auto">
      <title id={titleId}>{SUMMARY}</title>
      <defs>
        <DotGrid id={dots} />
      </defs>
      <rect x={0.5} y={0.5} width={711} height={251} rx={12} fill="#ffffff" className={C.card} />
      <rect x={0.5} y={0.5} width={711} height={251} rx={12} fill={`url(#${dots})`} stroke="#e2e8f0" className={C.cardStroke} />

      <text x={356} y={47} textAnchor="middle" fill="#1e293b" className={`${C.ink} font-serif`} fontSize={21} letterSpacing="0.01em">
        {GOAL}
      </text>
      <path d="M 340 66 L 372 66" stroke="#d4a562" strokeWidth={1.5} strokeLinecap="round" className={C.gold} />

      <path
        d="M 593 104 L 656 104 A 24 24 0 0 1 680 128 L 680 194 A 24 24 0 0 1 656 218 L 56 218 A 24 24 0 0 1 32 194 L 32 128 A 24 24 0 0 1 56 104 L 106 104"
        fill="none"
        stroke="#c9a467"
        strokeWidth={1.8}
        strokeDasharray="5 6"
        strokeLinecap="round"
        className={`${C.gold} research-flow`}
      />
      <path d="M 119 104 L 593 104" fill="none" stroke="#1e293b" strokeWidth={2.5} strokeLinecap="round" className={C.line} />
      <Chevron d="M 231 98 L 238 104 L 231 110" />
      <Chevron d="M 468 98 L 475 104 L 468 110" />
      <Chevron d="M 86 98 L 93 104 L 86 110" gold />
      <Chevron d="M 200 212 L 193 218 L 200 224" gold />
      <Chevron d="M 519 212 L 512 218 L 519 224" gold />
      {xs.map((x) => (
        <Station key={x} cx={x} cy={104} halo={15} ring={9} core={3.5} />
      ))}

      {STATIONS.map((s, i) => (
        <g key={s.verb}>
          <text x={xs[i]} y={146} textAnchor="middle" fill="#1e293b" className={`${C.ink} font-serif`} fontSize={19}>
            {s.verb}
          </text>
          <text x={xs[i]} y={169} textAnchor="middle" fill="#475569" className={`${C.muted} font-sans`} fontSize={13}>
            {s.lines.map((line, j) => (
              <tspan key={line} x={xs[i]} dy={j === 0 ? 0 : 18}>
                {line}
              </tspan>
            ))}
          </text>
        </g>
      ))}

      <rect x={300} y={208} width={112} height={20} fill="#ffffff" className={C.card} />
      <text x={356} y={222} textAnchor="middle" fill="#8a6a30" className={`${C.label} font-sans`} fontSize={12} letterSpacing="0.02em">
        Feedback loop
      </text>
    </svg>
  );
}

/* ---------- Narrow layout (below md): stations down a vertical line ---------- */
function NarrowDiagram({ uid }: { uid: string }) {
  const ys = [146, 226, 306];
  const dots = `rf-dots-narrow-${uid}`;
  const titleId = `rf-title-narrow-${uid}`;
  return (
    <svg viewBox="0 0 350 386" role="img" aria-labelledby={titleId} className="md:hidden mx-auto w-full max-w-[420px] h-auto">
      <title id={titleId}>{SUMMARY}</title>
      <defs>
        <DotGrid id={dots} />
      </defs>
      <rect x={0.5} y={0.5} width={349} height={385} rx={12} fill="#ffffff" className={C.card} />
      <rect x={0.5} y={0.5} width={349} height={385} rx={12} fill={`url(#${dots})`} stroke="#e2e8f0" className={C.cardStroke} />

      <text x={175} y={42} textAnchor="middle" fill="#1e293b" className={`${C.ink} font-serif`} fontSize={19} letterSpacing="0.01em">
        <tspan x={175} dy={0}>Smart and Equitable</tspan>
        <tspan x={175} dy={27}>Infrastructure Resilience</tspan>
      </text>
      <path d="M 161 90 L 189 90" stroke="#d4a562" strokeWidth={1.5} strokeLinecap="round" className={C.gold} />

      <path
        d="M 28 306 L 28 340 A 20 20 0 0 0 48 360 L 302 360 A 20 20 0 0 0 322 340 L 322 128 A 20 20 0 0 0 302 108 L 48 108 A 20 20 0 0 0 28 128 L 28 135"
        fill="none"
        stroke="#c9a467"
        strokeWidth={1.8}
        strokeDasharray="5 6"
        strokeLinecap="round"
        className={`${C.gold} research-flow`}
      />
      <path d="M 28 146 L 28 306" fill="none" stroke="#1e293b" strokeWidth={2.5} strokeLinecap="round" className={C.line} />
      <Chevron d="M 22 182 L 28 189 L 34 182" />
      <Chevron d="M 22 262 L 28 269 L 34 262" />
      <Chevron d="M 316 238 L 322 231 L 328 238" gold />
      <Chevron d="M 179 102 L 172 108 L 179 114" gold />
      <Chevron d="M 92 354 L 99 360 L 92 366" gold />
      {ys.map((y) => (
        <Station key={y} cx={28} cy={y} halo={14} ring={8.5} core={3.2} />
      ))}

      {STATIONS.map((s, i) => (
        <g key={s.verb}>
          <text x={54} y={ys[i] + 6} fill="#1e293b" className={`${C.ink} font-serif`} fontSize={17}>
            {s.verb}
          </text>
          <text x={54} y={ys[i] + 28} fill="#475569" className={`${C.muted} font-sans`} fontSize={12.5}>
            {s.title}
          </text>
        </g>
      ))}

      <rect x={119} y={350} width={112} height={20} fill="#ffffff" className={C.card} />
      <text x={175} y={364} textAnchor="middle" fill="#8a6a30" className={`${C.label} font-sans`} fontSize={12} letterSpacing="0.02em">
        Feedback loop
      </text>
    </svg>
  );
}

export default function ResearchFramework() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <figure className="my-6 rounded-xl shadow-sm">
      <WideDiagram uid={uid} />
      <NarrowDiagram uid={uid} />
    </figure>
  );
}
