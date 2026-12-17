/**
 * Insights — unpublished. Routes are not mounted and INCLUDE_INSIGHTS is false
 * in the sitemap script. Copy here matches the live positioning so turning the
 * section on later does not revive the old offer.
 */

export interface ArticleSection {
  heading?: string
  paragraphs: string[]
  bullets?: string[]
}

export interface Article {
  slug: string
  title: string
  date: string
  readMinutes: number
  tag: string
  excerpt: string
  linkedInUrl?: string
  sections: ArticleSection[]
}

export const articles: Article[] = [
  {
    slug: 'a-website-that-works-on-a-phone',
    title: 'A website that works on a phone',
    date: '2026-06-15',
    readMinutes: 4,
    tag: 'Websites',
    excerpt: 'Most people will meet a small business on a phone first. The page has one job: load, explain the work, and make it easy to get in touch.',
    sections: [
      {
        paragraphs: [
          'If the site is slow, crowded, or impossible to tap, people leave. A five-page site with a contact form that actually reaches the inbox is enough for most local and service businesses.',
          'Tech Starter includes that site, plus the Google listing, domain, and email around it, for $750.',
        ],
      },
    ],
  },
  {
    slug: 'your-google-listing-is-part-of-the-business',
    title: 'Your Google listing is part of the business',
    date: '2026-06-22',
    readMinutes: 4,
    tag: 'Google',
    excerpt: 'A Google Business Profile with the right name, hours, and phone number is how nearby customers decide to call.',
    sections: [
      {
        paragraphs: [
          'The listing is not a side project. It is the first result a lot of people see. Wrong hours or an old phone number costs jobs before anyone reaches the website.',
          'Setting it up, or cleaning up the one that is already there, is part of Tech Starter.',
        ],
      },
    ],
  },
  {
    slug: 'email-on-your-own-domain',
    title: 'Email on your own domain',
    date: '2026-07-01',
    readMinutes: 3,
    tag: 'Email',
    excerpt: 'A free inbox with the business name in the signature is not the same as email on a domain you own.',
    sections: [
      {
        paragraphs: [
          'The domain, the mailbox, and the site should be on accounts you control. When the person who set them up leaves, you should still be able to log in.',
          'The handoff includes a short guide so that is true on day one.',
        ],
      },
    ],
  },
  {
    slug: 'what-a-fixed-price-engagement-includes',
    title: 'What a fixed-price engagement includes',
    date: '2026-07-08',
    readMinutes: 4,
    tag: 'Pricing',
    excerpt: 'Tech Starter is $750 once. Tech Partner is $150 a month, month to month. Bigger projects are quoted.',
    sections: [
      {
        paragraphs: [
          'The first call is 20 minutes and free. The quote is one page. You review each piece before it goes live, and you own the site, the domain, and the accounts.',
          'Tech Partner covers updates, fixes, renewals, and a quick answer when a login stops working. It is month to month.',
        ],
      },
    ],
  },
]

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug)
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
