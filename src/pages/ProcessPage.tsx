import usePageMeta from '../hooks/usePageMeta'
import PageHeader from '../components/PageHeader'
import CTABand from '../components/CTABand'
import ProcessJourney from '../components/ProcessJourney'

export default function ProcessPage() {
  usePageMeta(
    'Our Process: Free Call, Fixed Quote, Build, Handoff',
    'How a Stratos engagement works: a free 20-minute call, a one-page fixed quote, a build you review before it goes live, and a handoff you own.',
    { breadcrumb: 'Our Process' },
  )

  return (
    <>
      <PageHeader
        eyebrow="Our Process"
        title={
          <>
            Four steps. <span className="gradient-text italic">You own the result.</span>
          </>
        }
        lede="A free call, a fixed quote, a build you review, and a handoff. You can stop after the quote and keep the page. Nothing goes live until you have seen it."
      />

      <section className="relative overflow-hidden section-sm bg-bg">
        <div className="relative container-page">
          <ProcessJourney />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { title: 'Fixed price, written first', body: 'One page, one price, before the build starts.' },
              { title: 'You own everything', body: 'Site, domain, and accounts, plus a short guide.' },
              { title: 'Month to month', body: 'Tech Partner has no long contract. Cancel when you want.' },
            ].map((p) => (
              <div key={p.title} className="card p-6 text-center" data-reveal>
                <h3 className="t-h5 text-text-base mb-2">{p.title}</h3>
                <p className="text-muted font-medium text-caption">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand title="Step one is free." body="Twenty minutes. You tell me what is slowing you down. I tell you the price before any work starts." />
    </>
  )
}
