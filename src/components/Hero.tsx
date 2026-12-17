import { useEffect, useRef } from 'react'
import BookCallLink from './BookCallLink'
import CountUp from './CountUp'
import SitePreview from './SitePreview'

/** Published offer facts. They count up when the hero is first seen. */
const metrics: { value: number; format: (n: number) => string; label: string; gold?: boolean }[] = [
  { value: 750, format: (n) => `$${Math.round(n)}`, label: 'Tech Starter, one time', gold: true },
  { value: 150, format: (n) => `$${Math.round(n)}`, label: 'Tech Partner, per month', gold: true },
  { value: 20, format: (n) => `${Math.round(n)} min`, label: 'free call, no long contract' },
]

/** Faint concentric survey rings — the "from altitude" brand signature, kept as
 *  ambient texture behind the product shot rather than the main event. */
function AltitudeRings() {
  return (
    <svg className="hero-rings" viewBox="0 0 760 760" fill="none" aria-hidden="true">
      <g stroke="#2f8fff" strokeOpacity="0.28" strokeWidth="1">
        <circle cx="380" cy="360" r="120" /><circle cx="378" cy="362" r="186" />
      </g>
      <g stroke="#f5b544" strokeOpacity="0.3" strokeWidth="1.1">
        <circle cx="376" cy="364" r="246" /><circle cx="374" cy="366" r="310" /><circle cx="370" cy="370" r="374" />
      </g>
      <circle className="ring-sweep" cx="380" cy="360" r="186" fill="none" stroke="#ffca5c" strokeOpacity="0.85" strokeWidth="1.5" strokeDasharray="3 1160" />
    </svg>
  )
}

/** Small floating status card — overlaps the site frame for depth. */
function MissedCallCard() {
  return (
    <div className="metric-chip rounded-xl px-4 py-3 w-[220px]">
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-faint">Missed call</span>
        <span className="pulse-dot w-[6px] h-[6px] rounded-full" style={{ background: '#2f8fff', color: '#2f8fff' }} />
      </div>
      <p className="font-heading font-bold text-[17px] text-text-base leading-none">Text sent</p>
      <p className="mt-2 font-mono text-[10px] text-secondary font-bold">A missed call still becomes a lead</p>
    </div>
  )
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)

  // Cursor-follow light + pointer parallax. Enhancement only: never runs on
  // touch or under reduced-motion; CSS falls back to a static, composed frame.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reduced.matches) return

    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width
        const y = (e.clientY - r.top) / r.height
        el.style.setProperty('--mx', `${(x * 100).toFixed(2)}%`)
        el.style.setProperty('--my', `${(y * 100).toFixed(2)}%`)
        el.style.setProperty('--px', ((x - 0.5) * 18).toFixed(2))
        el.style.setProperty('--py', ((y - 0.5) * 18).toFixed(2))
      })
    }
    const onLeave = () => {
      el.style.setProperty('--px', '0')
      el.style.setProperty('--py', '0')
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section ref={ref} id="hero" className="relative overflow-hidden bg-bg" aria-label="Hero">
      <div className="pointer-events-none absolute inset-0 hero-aurora" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 hero-spotlight" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 hero-cursor-light" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 hero-horizon" aria-hidden="true" />

      <div className="relative container-page pt-16 pb-14 lg:pt-24 lg:pb-20">
        <div className="grid lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] gap-12 lg:gap-14 items-center">
          {/* Text column */}
          <div>
            <div className="rise-solid mb-7 inline-flex items-center gap-2 hero-kicker rounded-full pl-3 pr-4 py-[7px]">
              <span className="pulse-dot w-[6px] h-[6px] rounded-full flex-shrink-0" style={{ background: '#ffca5c', color: '#ffca5c' }} />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted font-medium">
                Websites · Google · Email
              </span>
            </div>

            <h1 className="font-display text-[42px] md:text-[54px] lg:text-[58px] leading-[0.98] tracking-[-0.028em] text-text-base rise-solid [font-optical-sizing:auto]" style={{ fontWeight: 340 }}>
              Tech that works for your small business,{' '}
              <em className="italic text-secondary" style={{ fontWeight: 420 }}>set up right the first time.</em>
            </h1>

            <p className="mt-6 text-muted font-medium text-body-lg max-w-[44ch] rise rise-2">
              I build your website, get you found on Google, set up your business email and domain, and stay on call when something breaks. One person, plain answers, fixed prices.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 rise rise-3">
              <BookCallLink label="hero_book_call" className="btn-primary">
                Book a free 20-minute call
              </BookCallLink>
              <a
                href="#work"
                className="link-underline"
                data-track="cta_click"
                data-track-label="hero_see_work"
                data-track-destination="work_section"
              >
                See my work
              </a>
            </div>

            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-faint rise rise-4">
              Recent work · Tellem.ai marketing site — designed, built, launched
            </p>
          </div>

          {/* Product column — the site frame, floated on an underglow over faint
              altitude rings, with a missed-call card layered for depth. */}
          <div className="relative flex justify-center lg:justify-end rise rise-3">
            <div className="pointer-events-none absolute -top-16 -right-10 w-[600px] h-[600px] hidden lg:block" aria-hidden="true">
              <AltitudeRings />
            </div>
            <div className="relative w-full max-w-[680px]">
              <div className="dash-underglow" aria-hidden="true" />
              <div className="relative z-10 parallax-back">
                <SitePreview />
              </div>
              <div className="hidden lg:block absolute -bottom-20 -left-6 z-20 parallax-fore">
                <div className="float-b">
                  <MissedCallCard />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Oversized outcome metrics — proof as earned numbers. */}
        <div className="relative mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-3 border-t border-[var(--line)] rise rise-4">
          {metrics.map((m) => (
            <div key={m.label} className="py-8 sm:pr-8 sm:border-r sm:last:border-r-0 border-[var(--line-soft)]">
              <div
                className={`font-display leading-none tracking-[-0.02em] text-[48px] lg:text-[56px] tabular-nums ${m.gold ? 'text-secondary' : 'text-text-base'}`}
                style={{ fontWeight: 460 }}
              >
                <CountUp value={m.value} format={m.format} />
              </div>
              <p className="mt-3 text-muted font-medium text-body-sm max-w-[26ch]">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
