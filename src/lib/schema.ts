/**
 * Structured data (JSON-LD).
 *
 * All schema is built here and injected by React (see components/SiteSchema.tsx
 * and hooks/usePageMeta.ts) rather than being hardcoded in index.html.
 *
 * Why that matters: index.html's <head> is copied verbatim into every
 * prerendered page. The FAQPage and WebPage blocks that used to live there were
 * therefore emitted on /pricing, /about, /terms — pages with no FAQ and a
 * description belonging to the homepage. Google requires structured data to
 * describe the page it appears on; markup that doesn't gets ignored, and at
 * worst earns a manual action. Building schema per-page fixes that at the root,
 * and because the site is prerendered the JSON-LD still lands in the static HTML
 * exactly as a crawler wants it.
 */

import { faqs } from '../data/faqs'
import { tiers } from '../data/pricing'
import { CONTACT_EMAIL, LINKEDIN_URL } from './site'

export const SITE_URL = 'https://www.stratosconsultingcrew.com'
export const SITE_NAME = 'Stratos Consulting Crew'
export const LEGAL_NAME = 'Stratos Consulting Crew LLC'
export const OG_IMAGE = `${SITE_URL}/og-image.png`

const ORG_ID = `${SITE_URL}/#organization`
const SERVICE_ID = `${SITE_URL}/#service`
const WEBSITE_ID = `${SITE_URL}/#website`

const SERVICES = ['Tech Starter', 'Tech Partner', 'Systems design, automation, and migrations']

/** Organization — the company itself. Site-wide. */
export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: LEGAL_NAME,
    alternateName: SITE_NAME,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/favicon.svg`,
    },
    image: OG_IMAGE,
    email: CONTACT_EMAIL,
    description:
      'Small-business tech consulting: websites, Google Business Profile, domains and business email, missed-call text-back, and ongoing support.',
    foundingDate: '2025',
    areaServed: { '@type': 'Country', name: 'United States' },
    contactPoint: {
      '@type': 'ContactPoint',
      email: CONTACT_EMAIL,
      contactType: 'customer service',
      availableLanguage: 'English',
    },
    // Only emitted when a real profile is configured — an empty or fabricated
    // sameAs is worse than none.
    ...(LINKEDIN_URL ? { sameAs: [LINKEDIN_URL] } : {}),
  }
}

/** ProfessionalService — the business as a service provider, with its catalog. */
export function professionalServiceSchema() {
  return {
    '@type': 'ProfessionalService',
    '@id': SERVICE_ID,
    name: LEGAL_NAME,
    url: SITE_URL,
    image: OG_IMAGE,
    email: CONTACT_EMAIL,
    parentOrganization: { '@id': ORG_ID },
    priceRange: '$',
    description:
      'Websites, Google Business Profile, domains, business email, and ongoing tech support for small businesses.',
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'TX',
      addressCountry: 'US',
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Dallas-Fort Worth' },
      { '@type': 'Country', name: 'United States' },
    ],
    knowsAbout: [
      'Small business websites',
      'Google Business Profile',
      'Domain names',
      'Business email',
      'Small-business technology',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Small-business tech services',
      itemListElement: SERVICES.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  }
}

/** WebSite — site-wide identity for the search engines. */
export function webSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-US',
  }
}

/** The three site-wide nodes, as one @graph. Injected once by <SiteSchema />. */
export function siteSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [organizationSchema(), professionalServiceSchema(), webSiteSchema()],
  }
}

/** WebPage — per page. Ties the page to the site and organization. */
export function webPageSchema(opts: { name: string; description: string; path: string }) {
  const url = `${SITE_URL}${opts.path === '/' ? '/' : opts.path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: 'en-US',
    primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
  }
}

/** FAQPage — homepage only, generated from the FAQ actually rendered there. */
export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

/**
 * Pricing — an OfferCatalog generated from the same array the cards render.
 * Published prices are a single number (min and max match). Quoted work has
 * no price in the markup, because the page doesn't show one.
 */
export function pricingSchema() {
  const url = `${SITE_URL}/pricing`
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    '@id': `${url}#offers`,
    name: 'Small-business tech engagements',
    url,
    provider: { '@id': ORG_ID },
    itemListElement: tiers.map((t, i) => ({
      '@type': 'Offer',
      position: i + 1,
      name: t.name,
      description: t.outcome,
      ...(t.priceLow != null && t.priceHigh != null
        ? {
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'USD',
              minPrice: t.priceLow,
              maxPrice: t.priceHigh,
              ...(t.unit === 'month'
                ? { billingIncrement: 1, unitCode: 'MON', unitText: 'month' }
                : {}),
            },
          }
        : {}),
      availability: 'https://schema.org/InStock',
      itemOffered: {
        '@type': 'Service',
        name: t.name,
        description: t.outcome,
        serviceType: 'Small-business tech consulting',
        provider: { '@id': ORG_ID },
      },
    })),
  }
}

/** BreadcrumbList — Home → this page. */
export function breadcrumbSchema(name: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
    ],
  }
}
