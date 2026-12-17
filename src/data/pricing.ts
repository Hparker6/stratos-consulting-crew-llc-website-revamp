/**
 * Pricing tiers — the single source for the rendered cards (Pricing.tsx) and the
 * Offer/OfferCatalog structured data (lib/schema.ts).
 *
 * Fixed prices are the numbers on the card. A quoted tier has no numeric price,
 * so the markup cannot advertise a figure the page doesn't show.
 */
export interface PricingTier {
  name: string
  /** Display string, exactly as rendered on the card. */
  price: string
  /** Null when the engagement is quoted rather than a published price. */
  priceLow: number | null
  priceHigh: number | null
  /** 'project' for one-off work, 'month' for Tech Partner, 'quoted' for custom. */
  unit: 'project' | 'month' | 'quoted'
  outcome: string
  features: string[]
  featured: boolean
}

export const tiers: PricingTier[] = [
  {
    name: 'Tech Starter',
    price: '$750',
    priceLow: 750,
    priceHigh: 750,
    unit: 'project',
    outcome: 'Set up once, set up right.',
    features: [
      'A fast, mobile-friendly website (up to 5 pages) with a contact form that reaches your inbox',
      'Google Business Profile set up or cleaned up',
      'Your domain and business email set up properly',
      'Missed-call text-back so a missed call still turns into a lead',
      'Basic SEO, analytics, and security headers',
    ],
    featured: true,
  },
  {
    name: 'Tech Partner',
    price: '$150/mo',
    priceLow: 150,
    priceHigh: 150,
    unit: 'month',
    outcome: 'Someone to call after the launch.',
    features: [
      'Site updates, fixes, and hosting checks',
      'Security certificate and domain renewals watched so nothing lapses',
      'A quick answer when a tool, account, or login stops working',
      'Month to month. No long contract',
    ],
    featured: false,
  },
  {
    name: 'Bigger projects',
    price: 'Quoted',
    priceLow: null,
    priceHigh: null,
    unit: 'quoted',
    outcome: 'Scoped before it starts.',
    features: [
      'Systems design and workflow design',
      'Automations',
      'Tool migrations',
      'A written quote, one page, before any build',
    ],
    featured: false,
  },
]

export const guarantees = [
  {
    title: 'Fixed price, written first',
    body: 'Tech Starter and Tech Partner are the prices on the page. Bigger work is quoted before it starts. No open-ended billing.',
  },
  {
    title: 'You own everything',
    body: 'You own your site, domain, and accounts, with a short guide. They stay yours whether or not we keep working together.',
  },
  {
    title: 'Month to month',
    body: 'The first call is free. Tech Partner is month to month. You are never locked into a long contract.',
  },
]
