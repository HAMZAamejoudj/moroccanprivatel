import { business } from '@/content/business-facts';
import type { Locale } from '@/i18n/routing';
import { SITE_URL } from './site';

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: business.name,
    url: SITE_URL,
    logo: `${SITE_URL}/moroccan-private-label.png`,
    email: business.email,
    telephone: business.phoneE164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      postalCode: business.address.postalCode,
      addressCountry: business.address.countryCode,
    },
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: business.email, telephone: business.phoneE164, availableLanguage: ['en', 'fr', 'ar', 'es'] }],
    sameAs: Object.values(business.social),
  };
}

export function websiteLd(_locale: Locale) { // eslint-disable-line @typescript-eslint/no-unused-vars
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE_ID, url: SITE_URL, name: business.name, publisher: { '@id': ORG_ID }, inLanguage: ['en', 'fr', 'ar', 'es'] };
}

export function webPageLd(opts: { url: string; name: string; description: string; locale: Locale; type?: string }) {
  return { '@context': 'https://schema.org', '@type': opts.type ?? 'WebPage', '@id': `${opts.url}#webpage`, url: opts.url, name: opts.name, description: opts.description, inLanguage: opts.locale, isPartOf: { '@id': SITE_ID }, about: { '@id': ORG_ID } };
}

export function serviceLd(opts: { url: string; name: string; description: string; locale: Locale; categories: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${opts.url}#service`,
    name: opts.name,
    serviceType: 'Private label cosmetics manufacturing',
    description: opts.description,
    provider: { '@id': ORG_ID },
    areaServed: 'Worldwide',
    url: opts.url,
    inLanguage: opts.locale,
    category: opts.categories,
    audience: { '@type': 'BusinessAudience', audienceType: 'Beauty brands, retailers, spas, hotels and distributors' },
  };
}

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })) };
}

export function faqLd(items: { q: string; a: string }[]) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })) };
}

export function blogPostingLd(opts: { url: string; title: string; description: string; image: string; published: string; modified: string; locale: Locale }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${opts.url}#article`,
    headline: opts.title,
    description: opts.description,
    image: [opts.image],
    datePublished: opts.published,
    dateModified: opts.modified,
    inLanguage: opts.locale,
    mainEntityOfPage: opts.url,
    author: { '@type': 'Organization', '@id': ORG_ID, name: business.name },
    publisher: { '@id': ORG_ID },
  };
}
