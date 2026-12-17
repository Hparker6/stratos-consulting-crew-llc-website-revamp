import usePageMeta from '../hooks/usePageMeta'
import PageHeader from '../components/PageHeader'
import Contact from '../components/Contact'
import { HAS_BOOKING } from '../lib/site'

/**
 * A real conversion destination. Previously /contact was a redirect to the
 * homepage's #contact anchor, which meant high-intent visitors on /pricing had
 * no reachable form. The form component is reused verbatim, so the homepage and
 * this page stay a single source of truth.
 */
export default function ContactPage() {
  usePageMeta(
    'Contact: Book a Free 20-Minute Call',
    'Book a free 20-minute call with Houston Parker at Stratos Consulting Crew. Tell me what is slowing the business down and I will tell you the price before any work starts.',
    { breadcrumb: 'Contact' },
  )

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Tell me what is slowing you down. <span className="gradient-text italic">I'll tell you the price.</span>
          </>
        }
        lede={
          HAS_BOOKING
            ? 'Pick a time on the calendar, or send a note below and I will come back within one business day. The first conversation is free and takes 20 minutes.'
            : 'Send a note below and I will come back within one business day. The first conversation is free and takes 20 minutes.'
        }
      />
      <Contact />
    </>
  )
}
