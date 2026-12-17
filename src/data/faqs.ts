/**
 * FAQ content — the single source for both the rendered accordion (FAQ.tsx) and
 * the FAQPage structured data (lib/schema.ts).
 *
 * Google requires FAQ markup to match the FAQ content visible on the page.
 */
export interface Faq {
  q: string
  a: string
}

export const faqs: Faq[] = [
  {
    q: "You're a small shop. Why trust you?",
    a: 'Because you can see my work and talk to the people I built it for. Every project has a fixed price and a written scope, and you own the finished result.',
  },
  {
    q: 'Do I have to sign a long contract?',
    a: 'No. Tech Partner is month to month.',
  },
  {
    q: 'What do I get for $750?',
    a: 'Tech Starter is a one-time setup: a mobile-friendly website up to 5 pages with a contact form, your Google Business Profile, your domain and business email, missed-call text-back, and basic SEO, analytics, and security headers.',
  },
  {
    q: 'How long is the first call?',
    a: 'Twenty minutes, free. You tell me what is slowing you down. I tell you what it would take, and the price, before any work starts.',
  },
]
