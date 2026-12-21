'use client'

import { useLayoutEffect, useState } from 'react'
import { ABAR_HERO_SRC } from '@/components/HeroPack'

const STORAGE_KEY = 'begood_abar_intro_seen'
const DURATION_MS = 3450

// Runs before first paint on a full page load, so the intro shows with no flash
// of the page underneath. Plays once per visit (sessionStorage) and never for
// people who have asked their device for reduced motion.
const GATE_SCRIPT = `try{var k='${STORAGE_KEY}';if(!sessionStorage.getItem(k)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){sessionStorage.setItem(k,'1');document.documentElement.classList.add('bg-intro-play')}}catch(e){}`

// Pieces of wood that fly off the stump on impact: [x, y, rotate, size]
const CHIPS = [
  [-120, -150, 220, 14], [-60, -210, -160, 10], [20, -190, 300, 12], [90, -170, -240, 16],
  [150, -110, 200, 9], [-170, -70, -300, 11], [60, -240, 140, 8], [-20, -130, 260, 10]
]

export default function AbarIntro() {
  const [state, setState] = useState('pending')

  useLayoutEffect(() => {
    const root = document.documentElement
    let play = root.classList.contains('bg-intro-play')
    if (!play) {
      // Client-side navigation (e.g. clicking A-Bar on the homepage): the gate
      // script does not run, so decide here, still before paint.
      try {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (!reduced && !sessionStorage.getItem(STORAGE_KEY)) {
          sessionStorage.setItem(STORAGE_KEY, '1')
          play = true
        }
      } catch {}
    }
    if (!play) {
      setState('done')
      return undefined
    }
    root.classList.add('bg-intro-play', 'bg-intro-lock')
    setState('play')
    const timer = setTimeout(() => setState('done'), DURATION_MS)
    return () => clearTimeout(timer)
  }, [])

  useLayoutEffect(() => {
    if (state === 'done') document.documentElement.classList.remove('bg-intro-play', 'bg-intro-lock')
  }, [state])

  if (state === 'done') return null

  return (
    <div className="abar-intro" data-state={state}>
      <script dangerouslySetInnerHTML={{ __html: GATE_SCRIPT }} />
      <div className="abar-intro__stage" aria-hidden="true">
        <svg className="abar-intro__scene" viewBox="140 200 600 600" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="ai-bg" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#3A271C" />
              <stop offset="100%" stopColor="#1A110C" />
            </radialGradient>
            <linearGradient id="ai-brass" x1="0" y1="-160" x2="0" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF3C4" />
              <stop offset="18%" stopColor="#F0D48A" />
              <stop offset="55%" stopColor="#C9A45C" />
              <stop offset="100%" stopColor="#7A5A22" />
            </linearGradient>
            <linearGradient id="ai-handle" x1="0" y1="-12" x2="0" y2="12" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5A36" />
              <stop offset="50%" stopColor="#6A4026" />
              <stop offset="100%" stopColor="#3E2414" />
            </linearGradient>
            <linearGradient id="ai-bark" x1="280" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E130C" />
              <stop offset="35%" stopColor="#4A3020" />
              <stop offset="65%" stopColor="#3B2618" />
              <stop offset="100%" stopColor="#170E08" />
            </linearGradient>
            <radialGradient id="ai-top" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D6AE7E" />
              <stop offset="100%" stopColor="#9A6B42" />
            </radialGradient>
            <radialGradient id="ai-flash" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE6A6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#E2C27E" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="440" cy="772" rx="230" ry="26" fill="#000" opacity="0.45" />

          <g className="abar-intro__shake">
            {/* Stump */}
            <path d="M280 525 L280 768 Q440 800 600 768 L600 525 Z" fill="url(#ai-bark)" />
            <g stroke="#140B06" strokeWidth="3" strokeLinecap="round" opacity="0.7" fill="none">
              <path d="M305 545 Q300 640 310 760" /><path d="M342 552 Q350 660 338 770" />
              <path d="M388 560 Q380 670 392 778" /><path d="M436 562 Q444 680 432 780" />
              <path d="M484 560 Q476 670 488 778" /><path d="M530 552 Q540 660 528 772" />
              <path d="M572 545 Q566 640 576 762" />
            </g>
            <ellipse cx="440" cy="525" rx="160" ry="42" fill="url(#ai-top)" />
            <g fill="none" stroke="#7A4E2C" strokeWidth="2" opacity="0.75">
              <ellipse cx="440" cy="525" rx="130" ry="33" /><ellipse cx="440" cy="525" rx="98" ry="25" />
              <ellipse cx="440" cy="525" rx="66" ry="17" /><ellipse cx="440" cy="525" rx="34" ry="9" />
            </g>
            <path className="abar-intro__crack" d="M440 527 L418 538 L428 548 L404 560" fill="none" stroke="#2A1A10" strokeWidth="3" strokeLinecap="round" />

            {/* Axe: handle from the hands (pivot) to the head; blade faces the stump at impact */}
            <g transform="translate(775 281) rotate(172)">
              <g className="abar-intro__axe">
                <path d="M-8 -13 L372 -10 L372 10 L-8 13 Q-19 0 -8 -13 Z" fill="url(#ai-handle)" />
                <path d="M30 -4 L340 -3 M60 5 L300 4" stroke="#2E1A0D" strokeWidth="1.5" opacity="0.6" />
                <rect x="335" y="26" width="56" height="28" rx="6" fill="url(#ai-brass)" stroke="#5E4419" strokeWidth="2" />
                <path d="M336 -32 C328 -75 290 -115 262 -200 Q365 -236 470 -196 C446 -130 404 -78 392 -32 Z" fill="url(#ai-brass)" stroke="#5E4419" strokeWidth="2.5" />
                <path d="M272 -196 Q365 -228 460 -192" fill="none" stroke="#FFF8DC" strokeWidth="4" opacity="0.85" />
                <rect x="328" y="-34" width="70" height="68" rx="10" fill="url(#ai-brass)" stroke="#5E4419" strokeWidth="2.5" />
                <g fill="none" stroke="#7A5A22" strokeWidth="1.8" opacity="0.75">
                  <path d="M290 -172 Q365 -198 444 -170" />
                  <path d="M342 -52 C334 -90 310 -122 298 -154" />
                  <path d="M388 -52 C396 -90 418 -126 432 -156" />
                  <circle cx="363" cy="0" r="14" />
                </g>
                <text className="abar-intro__engrave" x="366" y="-128" transform="rotate(180 366 -134)" textAnchor="middle" fontFamily="var(--font-display), Archivo, sans-serif" fontWeight="900" fontSize="18" letterSpacing="2" fill="#4A3410">HARD WORK</text>
              </g>
            </g>

            {/* Impact */}
            <ellipse className="abar-intro__flash" cx="445" cy="522" rx="190" ry="120" fill="url(#ai-flash)" />
            <g transform="translate(445 520)">
              {CHIPS.map(([x, y, r, s], i) => (
                <rect
                  key={i}
                  className="abar-intro__chip"
                  x={-s / 2}
                  y={-s / 4}
                  width={s}
                  height={s / 2}
                  rx="1.5"
                  fill={i % 2 ? '#C79A68' : '#8E5E38'}
                  style={{ '--x': `${x}px`, '--y': `${y}px`, '--r': `${r}deg` }}
                />
              ))}
            </g>
          </g>
        </svg>
        <img className="abar-intro__box" src={ABAR_HERO_SRC} alt="" width="784" height="493" />
      </div>
      <button type="button" className="abar-intro__skip" onClick={() => setState('done')}>
        Skip intro
      </button>
    </div>
  )
}
