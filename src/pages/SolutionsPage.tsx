import usePageMeta from '../hooks/usePageMeta'
import PageHeader from '../components/PageHeader'
import CTABand from '../components/CTABand'
import { tiers } from '../data/pricing'

/**
 * /solutions is the services page. The route stays /solutions; /services
 * redirects here. Three offers, plus the one piece of work cleared to show.
 */
const offers = [
  {
    id: 'tech-starter',
    eyebrow: 'Tech Starter',
    price: '$750, one time',
    title: 'Set up right the first time.',
    body: 'A website, a Google listing, a domain, and business email, done together so the pieces actually connect.',
  },
  {
    id: 'tech-partner',
    eyebrow: 'Tech Partner',
    price: '$150/month, month to month',
    title: 'Someone on call after launch.',
    body: 'Updates, fixes, renewals, and a quick answer when a tool, account, or login stops working. No long contract.',
  },
  {
    id: 'bigger-projects',
    eyebrow: 'Bigger projects',
    price: 'Quoted',
    title: 'Systems, automation, migrations.',
    body: 'Systems design, workflow design, automations, and tool migrations. One page, one price, before the work starts.',
  },
]

export default function SolutionsPage() {
  usePageMeta(
    'Services: Websites, Google, and Email for Small Businesses',
    'Tech Starter is $750 once: website, Google Business Profile, domain and email, and missed-call text-back. Tech Partner is $150 a month. Bigger projects are quoted.',
    { breadcrumb: 'Services' },
  )

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Three ways to start. <span className="gradient-text italic">Two of them have a price.</span>
          </>
        }
        lede="Tech Starter is a one-time setup. Tech Partner is month to month. Bigger projects, systems design, automation, and migrations, are quoted before they start."
      />

      <div className="bg-bg">
        <div className="container-page">
          <nav className="flex flex-wrap gap-2" aria-label="Jump to an offer">
            {offers.map((o, i) => (
              <a key={o.id} href={`#${o.id}`} className="chip-outline">
                {`${String(i + 1).padStart(2, '0')} · ${o.eyebrow}`}
              </a>
            ))}
            <a href="#work" className="chip-outline">
              04 · Recent work
            </a>
          </nav>
        </div>
      </div>

      <section className="section-sm bg-bg">
        <div className="container-page space-y-16 lg:space-y-20">
          {offers.map((offer, i) => {
            const tier = tiers[i]
            return (
              <article key={offer.id} id={offer.id} className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                <div>
                  <p className="eyebrow text-secondary mb-3">{offer.eyebrow}</p>
                  <h2 className="t-h2">{offer.title}</h2>
                  <p className="mt-4 text-muted font-medium text-body-lg">{offer.body}</p>
                  <p className="mt-6 gradient-num font-heading font-extrabold text-[32px] leading-tight tracking-tight">
                    {offer.price}
                  </p>
                </div>
                <ul className="card p-7 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[15px] text-muted font-medium leading-snug">
                      <span className="text-secondary font-bold mt-[1px] flex-shrink-0">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </section>

      <section id="work" className="section bg-elevated border-t-hairline">
        <div className="container-page max-w-3xl">
          <p className="eyebrow text-primary mb-3">Recent work</p>
          <h2 className="t-h2">Tellem.ai</h2>
          <p className="mt-4 text-muted font-medium text-body-lg">
            Marketing site. Designed, built, and launched.
          </p>
        </div>
      </section>

      <CTABand />
    </>
  )
}
