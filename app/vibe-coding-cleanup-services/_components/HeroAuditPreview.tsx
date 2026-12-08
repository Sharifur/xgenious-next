'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';

const SCORE = 38;

const CATEGORIES = [
  { name: 'Security', score: 24, findings: '3 critical', color: '#dc2626' },
  { name: 'Functionality', score: 41, findings: '2 high', color: '#ea580c' },
  { name: 'UI / UX', score: 58, findings: '5 medium', color: '#d97706' },
  { name: 'Responsive', score: 32, findings: '4 high', color: '#ea580c' },
];

const FINDINGS = [
  { sev: 'Critical', bg: '#fee2e2', color: '#b91c1c', text: 'Stripe secret key exposed in the frontend bundle' },
  { sev: 'Critical', bg: '#fee2e2', color: '#b91c1c', text: 'Any signed-in user can read every customer’s orders' },
  { sev: 'High', bg: '#ffedd5', color: '#c2410c', text: 'Checkout table overflows and breaks on phones' },
];

const VERDICT = [
  { label: 'Keep', pct: 62, color: '#16a34a' },
  { label: 'Fix', pct: 29, color: '#f59e0b' },
  { label: 'Rebuild', pct: 9, color: '#dc2626' },
];

const RING_R = 52;
const RING_C = 2 * Math.PI * RING_R;
const EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroAuditPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduceMotion = useReducedMotion();
  const play = inView || !!reduceMotion;
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!play || reduceMotion) return;
    const controls = animate(0, SCORE, {
      duration: 1.6,
      delay: 0.3,
      ease: EASE,
      onUpdate: (v) => setScore(Math.round(v)),
    });
    return () => controls.stop();
  }, [play, reduceMotion]);

  const t = (delay: number, duration = 0.6) =>
    reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE };

  return (
    <div ref={ref} className="w-full max-w-[880px] mx-auto mt-4 sm:mt-6">
      <div
        className="relative rounded-[20px] bg-white border border-[#e5e7ec] shadow-[0_30px_70px_rgba(15,17,18,0.14)] overflow-hidden text-left"
        role="img"
        aria-label="Example audit report: production readiness 38 out of 100. Security 24, Functionality 41, UI/UX 58, Responsive 32. Verdict: keep 62%, fix 29%, rebuild 9%. Reviewed by the Xgenious senior team."
      >
        {/* Report header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-[#f0f1f3] bg-[#fafafa]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-lg bg-[#0F1112] text-white text-[12px] font-bold flex items-center justify-center flex-shrink-0">
              XG
            </span>
            <div className="min-w-0">
              <p className="text-[14px] sm:text-[15px] font-semibold text-[#0F1112] leading-tight">Vibe Coding Audit Report</p>
              <p className="text-[12px] text-[#6b7280] truncate">my-lovable-app · Lovable + Supabase + Stripe</p>
            </div>
          </div>
          <span className="text-[11px] font-medium text-[#6b7280] px-2.5 py-1 rounded-full bg-white border border-[#e5e7ec]">
            Full Audit · 4 modules
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr]">
          {/* Score */}
          <div className="flex md:flex-col items-center gap-5 md:gap-3 px-5 sm:px-7 py-6 border-b md:border-b-0 md:border-r border-[#f0f1f3]">
            <div className="relative w-[120px] h-[120px] flex-shrink-0">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle cx="60" cy="60" r={RING_R} fill="none" stroke="#f0f1f3" strokeWidth="10" />
                <motion.circle
                  cx="60"
                  cy="60"
                  r={RING_R}
                  fill="none"
                  stroke="#ea580c"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={RING_C}
                  initial={{ strokeDashoffset: RING_C }}
                  animate={play ? { strokeDashoffset: RING_C * (1 - SCORE / 100) } : undefined}
                  transition={t(0.3, 1.6)}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[34px] font-semibold tabular-nums text-[#0F1112] leading-none">{reduceMotion ? SCORE : score}</span>
                <span className="text-[11px] text-[#8A8F99] mt-1">/ 100</span>
              </div>
            </div>
            <div className="md:text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#8A8F99]">Production readiness</p>
              <motion.p
                className="mt-1 text-[13px] font-semibold text-[#c2410c]"
                initial={{ opacity: 0 }}
                animate={play ? { opacity: 1 } : undefined}
                transition={t(1.8)}
              >
                Not ready to launch
              </motion.p>
              <p className="mt-1 text-[12px] leading-[18px] text-[#6b7280]">14 findings, each with a fix and effort estimate</p>
            </div>
          </div>

          {/* Breakdown */}
          <div className="px-5 sm:px-7 py-6 flex flex-col gap-6">
            <div className="flex flex-col gap-3.5">
              {CATEGORIES.map((c, i) => (
                <div key={c.name}>
                  <div className="flex items-baseline justify-between gap-3 mb-1.5">
                    <span className="text-[13px] font-medium text-[#0F1112]">{c.name}</span>
                    <span className="text-[12px] text-[#6b7280]">
                      <span className="font-semibold tabular-nums text-[#0F1112]">{c.score}</span>
                      <span className="mx-1.5 text-[#d1d5db]">·</span>
                      {c.findings}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#f0f1f3] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full origin-left"
                      style={{ background: c.color, width: `${c.score}%` }}
                      initial={{ scaleX: 0 }}
                      animate={play ? { scaleX: 1 } : undefined}
                      transition={t(0.5 + i * 0.15, 0.9)}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Top findings (hidden on phones to keep the hero short) */}
            <div className="hidden sm:block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#8A8F99] mb-2">Top findings</p>
              <ul className="flex flex-col gap-2">
                {FINDINGS.map((f, i) => (
                  <motion.li
                    key={f.text}
                    className="flex items-start gap-2.5"
                    initial={{ opacity: 0, x: -6 }}
                    animate={play ? { opacity: 1, x: 0 } : undefined}
                    transition={t(1.4 + i * 0.15, 0.45)}
                  >
                    <span
                      className="mt-[1px] text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wide flex-shrink-0"
                      style={{ background: f.bg, color: f.color }}
                    >
                      {f.sev}
                    </span>
                    <span className="text-[13px] leading-[19px] text-[#374151]">{f.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Verdict */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#8A8F99] mb-2">Verdict by module</p>
              <div className="flex h-2.5 rounded-full overflow-hidden bg-[#f0f1f3]">
                {VERDICT.map((v, i) => (
                  <motion.div
                    key={v.label}
                    className="h-full origin-left"
                    style={{ background: v.color, width: `${v.pct}%` }}
                    initial={{ scaleX: 0 }}
                    animate={play ? { scaleX: 1 } : undefined}
                    transition={t(2 + i * 0.2, 0.5)}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                {VERDICT.map((v) => (
                  <span key={v.label} className="flex items-center gap-1.5 text-[12px] text-[#6b7280]">
                    <span className="w-2 h-2 rounded-full" style={{ background: v.color }} />
                    {v.label} <span className="font-semibold tabular-nums text-[#0F1112]">{v.pct}%</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sign-off */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-t border-[#f0f1f3] bg-[#fafafa]">
          <span className="text-[12px] text-[#6b7280]">Reviewed by hand by the Xgenious senior team</span>
          <motion.span
            className="text-[11px] font-bold uppercase tracking-[1px] px-3 py-1 rounded-md border-2 border-[#F26B4E] text-[#F26B4E] -rotate-3"
            initial={{ opacity: 0, scale: 1.6 }}
            animate={play ? { opacity: 1, scale: 1 } : undefined}
            transition={reduceMotion ? { duration: 0 } : { delay: 2.7, type: 'spring', stiffness: 400, damping: 18 }}
          >
            Fix plan ready
          </motion.span>
        </div>
      </div>
    </div>
  );
}
