import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import PageHeader from '../components/PageHeader'
import { pricingSchema } from '../lib/schema'
import Pricing from '../components/Pricing'
import CTABand from '../components/CTABand'

const notes = [
  {
    title: 'Tech Starter is $750',
    body: 'One time. Website, Google Business Profile, domain and email, missed-call text-back, and basic SEO, analytics, and security headers.',
  },
  {
    title: 'Tech Partner is $150 a month',
    body: 'Month to month. Updates, fixes, hosting checks, renewals watched, and a quick answer when something stops working.',
  },
  {
    title: 'Bigger projects are quoted',
    body: 'Systems design, automation, and migrations get a written quote before any work starts. The price does not move unless the scope does, and you approve it.',
  },
]

export default function PricingPage() {
  usePageMeta(
    'Pricing: Tech Starter $750, Tech Partner $150 a month',
    'Fixed prices for small-business tech. Tech Starter is $750 one time. Tech Partner is $150 a month, month to month. Bigger projects are quoted.',
    { breadcrumb: 'Pricing', jsonLd: pricingSchema() },
  )

  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title={
          <>
            Two fixed prices. <span className="gradient-text italic">One quote when it is bigger.</span>
          </>
        }
        lede="You should not have to book a call to learn the price of a website and a Google listing. Here are the numbers. Bigger systems work is quoted, in writing, before it starts."
      />

      <Pricing standalone />

      <section className="section-sm bg-elevated border-t-hairline">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary mb-3">What you are buying</p>
            <h2 className="t-h3">The price is the price.</h2>
            <p className="mt-4 text-muted font-medium text-body">
              Tech Starter and Tech Partner are not ranges. A free 20-minute call confirms the fit and,
              for anything beyond those two, turns into a one-page quote.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {notes.map((f) => (
              <div key={f.title} className="card p-6">
                <h3 className="t-h5 text-text-base mb-2">{f.title}</h3>
                <p className="text-muted font-medium text-caption">{f.body}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-faint font-medium text-caption max-w-2xl">
            Curious how a project actually runs?{' '}
            <Link to="/process" className="text-primary font-bold hover:underline">
              See the process.
            </Link>{' '}
            Free call, fixed quote, build, handoff.
          </p>
        </div>
      </section>

      <CTABand
        title="Get a one-page quote."
        body="A free 20-minute call is enough to confirm Tech Starter or Tech Partner, or to scope a bigger project before anyone starts building."
      />
    </>
  )
}
