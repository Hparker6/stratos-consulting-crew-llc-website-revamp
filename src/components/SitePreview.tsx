/**
 * Hero product frame. Same light window chrome the page was designed around,
 * now showing the work itself: a small-business site, set up and reachable.
 */
const INK = '#0e1726'
const MUTED = '#5c6b7e'
const FAINT = '#8a94a3'
const LINE = '#e7e9ee'
const BLUE = '#2f6fed'
const GOLD = '#dd9520'

const checks = [
  { label: 'Website', detail: 'Mobile-friendly, with a form that reaches the inbox' },
  { label: 'Google', detail: 'Business Profile set up so people can find you' },
  { label: 'Email', detail: 'Domain and business email on your name' },
]

export default function SitePreview() {
  return (
    <div className="dash-window w-full max-w-[680px] rounded-[14px] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-[11px]" style={{ background: '#f1f3f6', borderBottom: `1px solid ${LINE}` }}>
        <span className="flex gap-[6px]" aria-hidden="true">
          <i className="w-[10px] h-[10px] rounded-full" style={{ background: '#ff5f57' }} />
          <i className="w-[10px] h-[10px] rounded-full" style={{ background: '#febc2e' }} />
          <i className="w-[10px] h-[10px] rounded-full" style={{ background: '#28c840' }} />
        </span>
        <span className="ml-2 font-mono text-[12px] tracking-wide" style={{ color: '#6b7480' }}>
          yourbusiness.com
        </span>
        <span
          className="ml-auto flex items-center gap-[6px] font-mono text-[10px] font-bold uppercase tracking-[0.1em] px-2 py-[3px] rounded-full"
          style={{ background: '#dcfce7', color: '#15803d' }}
        >
          <span className="w-[6px] h-[6px] rounded-full" style={{ background: '#16a34a' }} /> Live
        </span>
      </div>

      {/* Extra bottom padding keeps the missed-call chip from covering the last row. */}
      <div className="p-4 sm:p-5 pb-8" style={{ background: '#f6f7f9' }}>
        <div className="rounded-[12px] overflow-hidden" style={{ background: '#fff', border: `1px solid ${LINE}` }}>
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: `1px solid ${LINE}` }}>
            <span className="font-heading font-bold text-[13px]" style={{ color: INK }}>
              Your business
            </span>
            <span
              className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] px-2 py-1 rounded-full text-white"
              style={{ background: BLUE }}
            >
              Call
            </span>
          </div>
          <div className="px-4 py-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] mb-2" style={{ color: GOLD }}>
              Local service
            </p>
            <p className="font-display text-[22px] leading-[1.05] tracking-[-0.02em]" style={{ color: INK, fontWeight: 460 }}>
              The work, easy to find and easy to book.
            </p>
            <p className="mt-2 text-[12px] leading-snug max-w-[36ch]" style={{ color: MUTED }}>
              A fast page, a Google listing, and a way to reach a person.
            </p>
          </div>
        </div>

        <ul className="mt-3 space-y-2">
          {checks.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-3 rounded-[10px] px-3 py-2.5"
              style={{ background: '#fff', border: `1px solid ${LINE}` }}
            >
              <span
                className="flex-shrink-0 w-[18px] h-[18px] rounded-full flex items-center justify-center"
                style={{ background: '#dcfce7', color: '#15803d' }}
                aria-hidden="true"
              >
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3.5 8.5l3 3 6-7" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block font-heading font-bold text-[13px] leading-tight" style={{ color: INK }}>
                  {item.label}
                </span>
                <span className="block font-mono text-[10px] leading-snug mt-[2px]" style={{ color: FAINT }}>
                  {item.detail}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
