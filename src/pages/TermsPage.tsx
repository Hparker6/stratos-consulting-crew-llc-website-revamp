import usePageMeta from '../hooks/usePageMeta'
import PageHeader from '../components/PageHeader'
import { CONTACT_EMAIL, CONTACT_MAILTO } from '../lib/site'

const EFFECTIVE = 'July 12, 2026'

export default function TermsPage() {
  usePageMeta(
    'Terms of Use',
    'Terms of use for the Stratos Consulting Crew LLC website, including published prices, quoted projects, and content ownership.',
    { breadcrumb: 'Terms of Use' },
  )

  return (
    <>
      <PageHeader
        eyebrow="Terms"
        title={
          <>
            The rules of this website. <span className="gradient-text italic">Short version.</span>
          </>
        }
        lede="These terms cover the use of this website. The work itself is governed by the written, fixed-scope agreement we sign before an engagement starts."
      />

      <section className="section bg-bg">
        <div className="container-prose">
          <p className="text-faint font-medium text-caption mb-10">Effective {EFFECTIVE}</p>

          <div className="space-y-8">
            <div>
              <h2 className="t-h4 mb-3">
                This site is information, not an offer
              </h2>
              <p className="text-muted font-medium text-body">
                Everything here is provided for general information. Nothing on this website is a binding
                offer, a contract, or professional advice for your specific situation. An engagement exists
                only once both parties sign a written agreement.
              </p>
            </div>

            <div>
              <h2 className="t-h4 mb-3">
                Published prices and written quotes
              </h2>
              <p className="text-muted font-medium text-body">
                Tech Starter is $750, one time. Tech Partner is $150 per month and is month to month. Bigger
                projects are quoted in writing before work starts. A price on this website becomes binding
                only in a signed agreement, and it does not change unless the scope changes and you approve it.
              </p>
            </div>

            <div>
              <h2 className="t-h4 mb-3">
                Work shown on this site
              </h2>
              <p className="text-muted font-medium text-body">
                The Tellem.ai marketing site is real work: it was designed, built, and launched. It is an
                example of the kind of site Stratos builds. It is not a promise that a new project will look
                the same or produce a particular business result.
              </p>
            </div>

            <div>
              <h2 className="t-h4 mb-3">
                Content ownership
              </h2>
              <p className="text-muted font-medium text-body">
                The text, design, code, and graphics on this website belong to Stratos Consulting Crew LLC.
                Deliverables built during a client engagement are a different matter: you own the site, domain,
                and accounts, as stated in our agreement.
              </p>
            </div>

            <div>
              <h2 className="t-h4 mb-3">
                Availability and liability
              </h2>
              <p className="text-muted font-medium text-body">
                We aim to keep this site accurate and available, but we provide it "as is" and cannot
                guarantee it is free of errors or always reachable. To the extent permitted by law, Stratos
                Consulting Crew LLC is not liable for losses arising from use of this website. This does not
                limit any obligation we take on in a signed engagement agreement.
              </p>
            </div>

            <div>
              <h2 className="t-h4 mb-3">
                Governing law and contact
              </h2>
              <p className="text-muted font-medium text-body">
                These terms are governed by the laws of the State of Texas, United States. Questions go to{' '}
                <a href={CONTACT_MAILTO} className="text-primary font-bold hover:underline">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
