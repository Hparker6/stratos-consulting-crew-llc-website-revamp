import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react'
import { CHART, DashFrame, Panel } from './dashboards/kit'

const vars = (o: Record<string, string | number>) => o as CSSProperties

/** How long a phase holds the screen before the journey advances on its own. */
const DWELL = 5600

function StageCall() {
  const bars = Array.from({ length: 32 }, (_, i) => {
    const a = Math.abs(Math.sin(i * 0.9)) * 0.55 + Math.abs(Math.sin(i * 0.31)) * 0.45
    return 18 + a * 78
  })
  const heard = [
    { t: 'the site does not work on a phone', d: 300 },
    { t: 'the Google listing is out of date', d: 700 },
    { t: 'missed calls never become leads', d: 1100 },
  ]
  return (
    <div className="grid md:grid-cols-[1.1fr_1fr] gap-3 h-full">
      <Panel
        className="h-full flex flex-col"
        title="Free call"
        right={
          <span className="flex items-center gap-[5px] font-mono text-[8px]" style={{ color: '#e0504f' }}>
            <span className="pulse-dot w-[6px] h-[6px] rounded-full" style={{ background: '#e0504f', color: '#e0504f' }} />
            live · 20 min
          </span>
        }
      >
        <div className="flex-1 flex items-center gap-[3px] min-h-[110px]">
          {bars.map((h, i) => (
            <span
              key={i}
              className="wave-bar flex-1 rounded-full"
              style={vars({
                height: `${h}%`,
                background: i % 6 === 0 ? CHART.blue : 'rgba(47,143,255,0.32)',
                '--d': `${(i % 8) * 110}ms`,
              })}
            />
          ))}
        </div>
        <p className="mt-2 font-mono text-[9px] text-faint">you talk · I listen · no pitch</p>
      </Panel>

      <Panel className="h-full flex flex-col" title="What I heard">
        <ul className="flex-1 flex flex-col justify-center gap-[14px]">
          {heard.map((h) => (
            <li key={h.t} className="stage-in flex items-center gap-2" style={vars({ '--d': `${h.d}ms` })}>
              <span className="w-[6px] h-[6px] rounded-full flex-shrink-0" style={{ background: CHART.amber }} />
              <span className="font-mono text-[10px] text-muted leading-tight">{h.t}</span>
            </li>
          ))}
        </ul>
        <div className="stage-in mt-3 pt-3" style={vars({ '--d': '1600ms', borderTop: '1px solid var(--line-soft)' })}>
          <span className="font-mono text-[9px]" style={{ color: CHART.gold }}>
            ✓ a straight read on what to fix first
          </span>
        </div>
      </Panel>
    </div>
  )
}

function StageQuote() {
  const lines = [
    { l: 'Website, up to 5 pages', n: 'included', d: 200 },
    { l: 'Google profile, domain, email', n: 'included', d: 550 },
    { l: 'Missed-call text-back', n: 'included', d: 900 },
  ]
  const prices = [
    { l: 'Tech Starter', v: '$750', pct: 100, top: true, d: 1300 },
    { l: 'Tech Partner', v: '$150/mo', pct: 62, d: 1500 },
    { l: 'Bigger projects', v: 'Quoted', pct: 40, d: 1700 },
  ]
  return (
    <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-3 h-full">
      <Panel className="h-full flex flex-col" title="One page of scope">
        <ul className="flex-1 flex flex-col justify-center gap-[15px]">
          {lines.map((s) => (
            <li key={s.l}>
              <div className="flex items-baseline justify-between gap-2 mb-[5px]">
                <span className="font-mono text-[9px] text-muted truncate">{s.l}</span>
                <span className="font-mono text-[8px] text-faint flex-shrink-0">{s.n}</span>
              </div>
              <div className="h-[5px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <div
                  className="grow-x h-full rounded-full"
                  style={vars({
                    '--d': `${s.d}ms`,
                    background: `linear-gradient(90deg, rgba(47,143,255,0.35), ${CHART.blue})`,
                  })}
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="stage-in mt-4 font-mono text-[9px] text-faint" style={vars({ '--d': '1200ms' })}>
          written down before anything is built
        </p>
      </Panel>

      <Panel className="h-full flex flex-col" title="One price" right={<span className="font-mono text-[8px] text-faint">published</span>}>
        <div className="flex-1 flex flex-col justify-center gap-[13px]">
          {prices.map((r) => (
            <div key={r.l}>
              <div className="flex items-baseline justify-between gap-2 mb-[4px]">
                <span className="font-mono text-[9px] text-muted truncate">{r.l}</span>
                <span className="font-mono text-[10px] font-bold flex-shrink-0" style={{ color: r.top ? CHART.gold : CHART.textMuted }}>
                  {r.v}
                </span>
              </div>
              <div className="h-[9px] relative">
                <div
                  className="grow-x absolute inset-y-0 left-0"
                  style={vars({
                    '--d': `${r.d}ms`,
                    width: `${r.pct}%`,
                    borderRadius: '0 4px 4px 0',
                    background: r.top
                      ? 'linear-gradient(90deg, rgba(15,169,111,0.45), #ffca5c)'
                      : 'linear-gradient(90deg, rgba(47,143,255,0.35), rgba(47,143,255,0.9))',
                    boxShadow: r.top ? '0 0 14px rgba(255, 202, 92,0.35)' : 'none',
                  })}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="stage-in mt-3 font-mono text-[9px]" style={vars({ '--d': '2000ms', color: CHART.gold })}>
          ▲ no surprise invoice
        </p>
      </Panel>
    </div>
  )
}

function StageBuild() {
  const pieces = [
    { l: 'SITE', v: 'Review', d: 150 },
    { l: 'GOOGLE', v: 'Review', d: 280 },
    { l: 'EMAIL', v: 'Review', d: 410 },
  ]
  const checks = [
    { t: 'you see each piece before it goes live', d: 1500 },
    { t: 'nothing launches until you say so', d: 1900 },
  ]
  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="grid grid-cols-3 gap-3">
        {pieces.map((k) => (
          <div key={k.l} className="stage-in dash-tile rounded-[10px] px-3 py-[10px]" style={vars({ '--d': `${k.d}ms` })}>
            <span className="font-mono text-[8px] tracking-[0.12em] text-faint">{k.l}</span>
            <div className="mt-1">
              <span className="font-heading font-bold text-[16px] leading-none text-text-base">{k.v}</span>
            </div>
          </div>
        ))}
      </div>
      <Panel className="flex-1 flex flex-col" title="In review" right={<span className="font-mono text-[8px] text-faint">not live yet</span>}>
        <ul className="flex-1 flex flex-col justify-center gap-3">
          {['Homepage and contact form', 'Google Business Profile', 'Domain and business email'].map((t, i) => (
            <li key={t} className="stage-in flex items-center gap-2" style={vars({ '--d': `${400 + i * 250}ms` })}>
              <span className="w-[6px] h-[6px] rounded-full" style={{ background: CHART.blue }} />
              <span className="font-mono text-[10px] text-muted">{t}</span>
            </li>
          ))}
        </ul>
      </Panel>
      <div className="space-y-[7px]">
        {checks.map((c) => (
          <p key={c.t} className="stage-in flex items-center gap-2 font-mono text-[9px] text-muted" style={vars({ '--d': `${c.d}ms` })}>
            <span style={{ color: CHART.gold }}>✓</span>
            {c.t}
          </p>
        ))}
      </div>
    </div>
  )
}

function StageHandoff() {
  const dests = [
    { y: 18, t: 'YOUR SITE', d: 700 },
    { y: 56, t: 'YOUR DOMAIN', d: 1000 },
    { y: 94, t: 'YOUR ACCOUNTS', d: 1300 },
  ]
  return (
    <div className="flex flex-col gap-3 h-full">
      <Panel className="flex-1 flex flex-col" title="What you keep" right={<span className="font-mono text-[8px] text-faint">yours</span>}>
        <svg width="100%" viewBox="0 0 300 112" className="flex-1" style={{ minHeight: 132, display: 'block' }} aria-hidden="true">
          {dests.map((dst) => (
            <path
              key={dst.t}
              className="flow-dash"
              d={`M 92 56 C 128 56, 140 ${dst.y}, 172 ${dst.y}`}
              fill="none"
              stroke="#ffca5c"
              strokeWidth="1.5"
              strokeDasharray="4 5"
              opacity="0.75"
            />
          ))}
          <rect x="14" y="36" width="78" height="40" rx="8" fill="rgba(47,143,255,0.12)" stroke="rgba(47,143,255,0.4)" />
          <text x="53" y="60" textAnchor="middle" fontFamily="monospace" fontSize="8" fill={CHART.textMuted}>
            SHORT GUIDE
          </text>
          {dests.map((dst) => (
            <g key={dst.t} className="tick-in" style={vars({ '--d': `${dst.d}ms` })}>
              <rect x="172" y={dst.y - 11} width="116" height="22" rx="6" fill="rgba(245, 181, 68,0.10)" stroke="rgba(245, 181, 68,0.32)" />
              <circle cx="185" cy={dst.y} r="5" fill="rgba(245, 181, 68,0.9)" />
              <path d={`M 182.6 ${dst.y} l 1.8 1.9 l 3.6 -3.9`} fill="none" stroke="#06281c" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <text x="196" y={dst.y + 3} fontFamily="monospace" fontSize="7.5" fill={CHART.textMuted}>
                {dst.t}
              </text>
            </g>
          ))}
        </svg>
      </Panel>
      <div className="grid grid-cols-2 gap-3">
        {[
          { t: 'you own it', s: 'site, domain, accounts', d: 1600 },
          { t: 'month to month', s: 'Tech Partner, if you want it', d: 1800 },
        ].map((c) => (
          <div key={c.t} className="stage-in dash-tile rounded-[10px] px-3 py-[10px]" style={vars({ '--d': `${c.d}ms` })}>
            <p className="font-mono text-[9px] font-bold" style={{ color: CHART.gold }}>
              ✓ {c.t}
            </p>
            <p className="font-mono text-[8px] text-faint mt-[3px]">{c.s}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

interface Phase {
  num: string
  short: string
  title: string
  duration: string
  file: string
  caption: string
  outcome: string
  detail: string[]
  stage: ReactNode
}

const phases: Phase[] = [
  {
    num: '01',
    short: 'Call',
    title: 'Free call',
    duration: 'Free · 20 minutes',
    file: 'free-call.notes',
    caption: 'You tell me what is slowing you down. I tell you whether I can help.',
    outcome: 'A straight answer. No obligation either way.',
    detail: [
      'You describe the website, the Google listing, the email, or whatever keeps breaking.',
      'I ask what you already have, and who can log in to it today.',
      'If I am not the right fit, I say so on the call.',
    ],
    stage: <StageCall />,
  },
  {
    num: '02',
    short: 'Quote',
    title: 'Fixed quote',
    duration: 'One page · one price',
    file: 'fixed-quote.pdf',
    caption: 'One page, one price, no surprises. Tech Starter and Tech Partner are already priced. Bigger work is quoted here.',
    outcome: 'A written scope you can say yes or no to.',
    detail: [
      'Tech Starter is $750, one time, when the work fits that list.',
      'Tech Partner is $150 a month, month to month.',
      'Systems design, automation, and migrations get their own written quote before anyone builds.',
    ],
    stage: <StageQuote />,
  },
  {
    num: '03',
    short: 'Build',
    title: 'Build',
    duration: 'You review first',
    file: 'build-review.live',
    caption: 'You review each piece before it goes live.',
    outcome: 'Nothing launches until you have seen it.',
    detail: [
      'The site, the Google profile, and the email are shown to you while they are still in review.',
      'Changes happen before launch, not after a surprise go-live.',
      'The scope on the quote is the scope that ships.',
    ],
    stage: <StageBuild />,
  },
  {
    num: '04',
    short: 'Handoff',
    title: 'Handoff',
    duration: 'You own it',
    file: 'handoff-guide.pdf',
    caption: 'You own your site, domain, and accounts, with a short guide.',
    outcome: 'The logins, the site, and a short guide. Tech Partner is optional.',
    detail: [
      'Accounts are in your name, not mine.',
      'A short guide covers how to log in and what to watch.',
      'Tech Partner, if you want it, stays month to month.',
    ],
    stage: <StageHandoff />,
  },
]

export default function ProcessJourney() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [held, setHeld] = useState(false)
  const [inView, setInView] = useState(false)
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([])

  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const dwell = useRef({ phase: 0, remaining: DWELL })

  useEffect(() => {
    if (dwell.current.phase !== active) dwell.current = { phase: active, remaining: DWELL }
    if (!auto || held || !inView || reduced) return

    const startedAt = Date.now()
    const t = window.setTimeout(() => setActive((i) => (i + 1) % phases.length), dwell.current.remaining)
    return () => {
      window.clearTimeout(t)
      dwell.current.remaining = Math.max(0, dwell.current.remaining - (Date.now() - startedAt))
    }
  }, [auto, held, inView, reduced, active])

  const go = (i: number) => {
    setAuto(false)
    setActive(i)
    setOpen(false)
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = phases.length - 1
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? Math.min(active + 1, last)
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? Math.max(active - 1, 0)
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : -1
    if (next < 0) return
    e.preventDefault()
    go(next)
    tabsRef.current[next]?.focus()
  }

  const ph = phases[active]

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="relative px-2 sm:px-6">
        <div className="absolute left-[12.5%] right-[12.5%] top-[23px] h-[2px] rounded wire-flow" aria-hidden="true" />
        <div className="absolute left-[12.5%] right-[12.5%] top-[19px]" aria-hidden="true">
          <span className="journey-packet absolute block w-[9px] h-[9px] rounded-full -ml-[4px]" />
        </div>

        <div role="tablist" aria-label="Engagement phases" onKeyDown={onKey} className="relative grid grid-cols-4 gap-1">
          {phases.map((p, i) => {
            const isActive = i === active
            const isDone = i < active
            return (
              <button
                key={p.num}
                ref={(el) => {
                  tabsRef.current[i] = el
                }}
                role="tab"
                id={`phase-tab-${p.num}`}
                aria-selected={isActive}
                aria-controls="phase-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => go(i)}
                className="group flex flex-col items-center gap-2 pt-1 pb-2 rounded-md"
              >
                <span className={`journey-node ${isActive ? 'is-active' : isDone ? 'is-done' : ''}`} aria-hidden="true">
                  {p.num}
                </span>
                <span
                  className={`font-mono text-[9px] sm:text-[10px] tracking-[0.08em] uppercase transition-colors duration-fast ${
                    isActive ? 'text-text-base' : 'text-faint group-hover:text-muted'
                  }`}
                >
                  {p.short}
                </span>
                <span className="block h-[2px] w-[26px] rounded-full overflow-hidden" style={{ background: 'var(--line)' }}>
                  {isActive && auto && !reduced && (
                    <span
                      key={active}
                      className="journey-dwell block h-full rounded-full"
                      style={vars({
                        '--dwell': `${DWELL}ms`,
                        animationPlayState: held || !inView ? 'paused' : 'running',
                      })}
                    />
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div role="tabpanel" id="phase-panel" aria-labelledby={`phase-tab-${ph.num}`} tabIndex={0} className="mt-7 focus-visible:outline-none">
        <div className="grid lg:grid-cols-[1fr_1.35fr] gap-6 lg:gap-8 items-start lg:items-center">
          <div key={`copy-${active}`} className="stage-in lg:pt-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h2 className="font-heading font-bold text-[26px] tracking-[-0.02em] text-text-base">{ph.title}</h2>
              <span className="chip-accent">{ph.duration}</span>
            </div>
            <p className="mt-3 text-muted font-medium text-body-sm leading-relaxed">{ph.caption}</p>

            <div className="note-accent px-4 py-3 mt-4">
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-secondary block mb-1">You walk away with</span>
              <p className="text-[14px] font-medium leading-relaxed text-muted">{ph.outcome}</p>
            </div>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-faint hover:text-muted transition-colors duration-fast"
            >
              <span className={`inline-block transition-transform duration-fast ${open ? 'rotate-90' : ''}`}>▸</span>
              What happens in this phase
            </button>
            <div className={`expandable ${open ? 'open' : ''}`}>
              <div>
                <ul className="space-y-2 pt-3">
                  {ph.detail.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-[14px] text-muted font-medium leading-snug">
                      <span className="text-primary font-bold mt-[1px] flex-shrink-0">·</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div key={`stage-${active}`} className="stage-screen">
            <DashFrame filename={ph.file}>
              <div className="grid min-h-[300px]">{ph.stage}</div>
            </DashFrame>
          </div>
        </div>
      </div>
    </div>
  )
}
