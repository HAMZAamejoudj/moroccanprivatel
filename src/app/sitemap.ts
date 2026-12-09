import type { MetadataRoute } from 'next';
import { locales, type Locale } from '@/i18n/routing';
import { articles } from '@/content/articles';
import { urlFor } from '@/lib/seo';

type Href = Parameters<typeof urlFor>[1];

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (hrefFor: (l: Locale) => Href, priority: number, lastModified = '2026-12-08') =>
    locales.map((l) => ({
      url: urlFor(l, hrefFor(l)),
      lastModified,
      priority,
      alternates: { languages: { ...Object.fromEntries(locales.map((x) => [x, urlFor(x, hrefFor(x))])), 'x-default': urlFor('en', hrefFor('en')) } },
    }));
  return [
    ...entry(() => '/', 1),
    ...entry(() => '/private-label', 0.9),
    ...entry(() => '/benefits', 0.8),
    ...entry(() => '/blog', 0.7),
    ...entry(() => '/contact', 0.8),
    ...articles.flatMap((a) => entry((l) => ({ pathname: '/blog/[slug]', params: { slug: a.slugs[l] } }), 0.6, a.updated)),
    ...entry(() => '/privacy-policy', 0.2),
    ...entry(() => '/legal-notice', 0.2),
  ];
}
