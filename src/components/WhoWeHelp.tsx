import SectionHeader from './SectionHeader'

function IconStore() {
  return (
    <svg width="26" height="26" viewBox="0 0 20 20" fill="none">
      <path d="M3 8.5L4.2 4h11.6L17 8.5" stroke="#2f8fff" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M3.5 8.5h13V16a1 1 0 01-1 1h-11a1 1 0 01-1-1V8.5z" stroke="#2f8fff" strokeWidth="1.3" />
      <path d="M8 17v-4h4v4" stroke="#2f8fff" strokeWidth="1.3" />
    </svg>
  )
}
function IconGear() {
  return (
    <svg width="26" height="26" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="3" stroke="#f5b544" strokeWidth="1.3" />
      <path
        d="M10 2v2.5M10 15.5V18M18 10h-2.5M4.5 10H2M15.7 4.3l-1.8 1.8M6.1 13.9l-1.8 1.8M15.7 15.7l-1.8-1.8M6.1 6.1L4.3 4.3"
        stroke="#f5b544"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  )
}
function IconWrench() {
  return (
    <svg width="26" height="26" viewBox="0 0 20 20" fill="none">
      <path
        d="M13.5 2.5a4 4 0 00-3.8 5.2L3 14.4a1.8 1.8 0 102.5 2.5l6.8-6.7a4 4 0 005.1-4.9l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6a4 4 0 00-.9.2z"
        stroke="#2f8fff"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}
function IconPin() {
  return (
    <svg width="26" height="26" viewBox="0 0 20 20" fill="none">
      <path d="M10 18s5.5-4.4 5.5-8.2A5.5 5.5 0 004.5 9.8C4.5 13.6 10 18 10 18z" stroke="#f5b544" strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="10" cy="9.5" r="1.8" stroke="#f5b544" strokeWidth="1.3" />
    </svg>
  )
}

const audiences = [
  {
    icon: <IconStore />,
    tileClass: 'icon-tile-blue',
    title: 'Local businesses',
    body: 'Shops, studios, and storefronts in Dallas–Fort Worth that need a site and a Google listing people can actually use.',
  },
  {
    icon: <IconWrench />,
    tileClass: 'icon-tile-blue',
    title: 'Service businesses',
    body: 'Trades and services where the owner is on a job, and a missed call or a broken form is a lost booking.',
  },
  {
    icon: <IconGear />,
    tileClass: 'icon-tile-green',
    title: 'Owner-operated',
    body: 'Companies small enough that one person still wears every hat, and the tech has to be simple enough to keep.',
  },
  {
    icon: <IconPin />,
    tileClass: 'icon-tile-green',
    title: 'Remote',
    body: 'The same setup for clients outside the metro. The call, the build, and the handoff all work from wherever you are.',
  },
]

interface Props {
  /** 'section' renders with its own heading band; 'embedded' renders just the cards. */
  variant?: 'section' | 'embedded'
  /** Homepage chapter number ("02"); standalone pages pass "◇" to avoid an orphan number. */
  index?: string
}

export default function WhoWeHelp({ variant = 'section', index = '02' }: Props) {
  const cards = (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
      {audiences.map((a, i) => (
        <article
          key={a.title}
          className="card card-lift p-7 hover:border-white/[0.14]"
          data-reveal
          data-reveal-delay={i * 70}
        >
          <div className="mb-6" aria-hidden="true">
            {a.icon}
          </div>
          <h3 className="font-display text-[21px] text-text-base tracking-[-0.01em] mb-2" style={{ fontWeight: 460 }}>{a.title}</h3>
          <p className="text-muted font-medium text-body-sm">{a.body}</p>
        </article>
      ))}
    </div>
  )

  if (variant === 'embedded') return cards

  return (
    <section
      id="who-we-help"
      className="section bg-elevated border-t-hairline"
    >
      <div className="container-page">
        <SectionHeader
          index={index}
          eyebrow="Who we help"
          accent="blue"
          title={
            <>
              Built for small businesses{' '}
              <em className="emph">
                that need it to work.
              </em>
            </>
          }
          lede="Small local and service businesses in the Dallas–Fort Worth area, and remote. One person, plain answers, fixed prices."
        />
        <div className="mt-12">{cards}</div>
      </div>
    </section>
  )
}
