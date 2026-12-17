import SectionHeader from './SectionHeader'

/**
 * The only client proof on the site. Tellem.ai is cleared to show.
 * Day-job work and unconfirmed names stay off the page.
 */
export default function RecentWork() {
  return (
    <section id="work" className="section bg-bg border-t-hairline">
      <div className="container-page">
        <SectionHeader
          index="05"
          eyebrow="Recent work"
          accent="gold"
          title={
            <>
              A real site,{' '}
              <em className="emph">shipped.</em>
            </>
          }
          lede="Recent work: the Tellem.ai marketing site. Designed, built, and launched."
        />

        <article className="mt-12 card-lg p-7 lg:p-10 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-8 lg:gap-12 items-center" data-reveal>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">Marketing site</p>
            <h3 className="font-display text-[40px] leading-none tracking-[-0.03em] text-text-base mt-3" style={{ fontWeight: 420 }}>
              Tellem.ai
            </h3>
            <p className="mt-5 text-muted font-medium text-body-lg max-w-[36ch]">
              Designed, built, and launched.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {['Designed', 'Built', 'Launched'].map((chip) => (
                <li key={chip} className="chip-accent">{chip}</li>
              ))}
            </ul>
          </div>

          <div className="dash-window rounded-[14px] overflow-hidden" aria-hidden="true">
            <div className="flex items-center gap-2 px-4 py-[11px]" style={{ background: '#f1f3f6', borderBottom: '1px solid #e4e7ec' }}>
              <span className="flex gap-[6px]">
                <i className="w-[10px] h-[10px] rounded-full" style={{ background: '#ff5f57' }} />
                <i className="w-[10px] h-[10px] rounded-full" style={{ background: '#febc2e' }} />
                <i className="w-[10px] h-[10px] rounded-full" style={{ background: '#28c840' }} />
              </span>
              <span className="ml-2 font-mono text-[12px] tracking-wide" style={{ color: '#6b7480' }}>tellem.ai</span>
            </div>
            <div className="p-5" style={{ background: '#f6f7f9' }}>
              <div className="rounded-[12px] p-5" style={{ background: '#0e1726' }}>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: '#ffca5c' }}>Marketing site</p>
                <p className="mt-3 font-display text-[28px] leading-[1.05] text-white" style={{ fontWeight: 420 }}>
                  Tellem.ai
                </p>
                <p className="mt-3 text-[13px] leading-snug max-w-[28ch]" style={{ color: '#a8b8cc' }}>
                  Designed, built, and launched.
                </p>
                <span className="mt-5 inline-flex font-mono text-[10px] font-bold uppercase tracking-[0.08em] px-3 py-1.5 rounded-full" style={{ background: '#2f8fff', color: '#fff' }}>
                  Live
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
