import usePageMeta from '../hooks/usePageMeta'
import PageHeader from '../components/PageHeader'
import About from '../components/About'
import WhoWeHelp from '../components/WhoWeHelp'
import CTABand from '../components/CTABand'

const values = [
  {
    title: 'Plain English, always',
    body: 'I write things down in words you can hand to someone else. No jargon for its own sake.',
  },
  {
    title: 'You can see the work',
    body: 'The Tellem.ai marketing site was designed, built, and launched. That is the recent work on this site. Every project has a fixed price and a written scope.',
  },
  {
    title: 'You own everything',
    body: 'You own your site, domain, and accounts, with a short guide. They stay yours whether or not we keep working together.',
  },
  {
    title: 'No long contract',
    body: 'The first call is free. Tech Partner is month to month. Bigger projects are quoted before they start.',
  },
]

export default function AboutPage() {
  usePageMeta(
    'About Houston Parker',
    'Houston Parker, BS Data Science, is a business analyst who builds websites and small-business tech systems. Stratos Consulting Crew serves small businesses in Dallas–Fort Worth and remote.',
    { breadcrumb: 'About' },
  )

  return (
    <>
      <PageHeader
        eyebrow="About"
        title={
          <>
            One person. <span className="gradient-text italic">Plain answers.</span>
          </>
        }
        lede="I'm Houston Parker. I have a BS in Data Science and work full time as a business analyst, so I spend my days turning messy business problems into systems that run. Stratos is where I do that for small businesses."
      />

      <About index="◇" />

      <section className="section bg-bg">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow text-secondary mb-3">Why trust a small shop?</p>
            <h2 className="t-h2">You can see the work, and you own the result.</h2>
            <p className="mt-5 text-muted font-medium text-body-lg">
              Recent work: the Tellem.ai marketing site, designed, built, and launched. Every project has a
              fixed price and a written scope, and you own the finished result.
            </p>
            <p className="mt-4 text-muted font-medium text-body-lg">
              The first conversation is a free 20-minute call. Tech Partner is month to month. You are never
              asked to sign a long contract to find out whether this is a fit.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {values.map((v, i) => (
              <article key={v.title} className="card card-lift p-6" data-reveal data-reveal-delay={(i % 2) * 80}>
                <h3 className="t-h5 text-text-base mb-2">{v.title}</h3>
                <p className="text-muted font-medium text-body-sm">{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WhoWeHelp index="◇" />
      <CTABand
        title="Meet me before you commit to anything."
        body="The call is 20 minutes with the person who would actually do the work. Free, and an honest read on whether I can help."
      />
    </>
  )
}
