import type { Metadata } from 'next';
import { getPathname } from '@/i18n/navigation';
import { locales, routing, type Locale } from '@/i18n/routing';
import { SITE_URL, IS_PRODUCTION } from './site';
import { img, type AssetKey } from '@/content/assets';

type Href = Parameters<typeof getPathname>[0]['href'];

export function urlFor(locale: Locale, href: Href): string {
  const p = getPathname({ locale, href });
  return `${SITE_URL}${p === '/' ? '' : p}` || SITE_URL;
}

const ogLocales: Record<Locale, string> = { en: 'en_US', fr: 'fr_FR', ar: 'ar_MA', es: 'es_ES' };

/** Builds canonical, reciprocal hreflang (incl. x-default), OG and robots for a page. */
export function pageMetadata(opts: {
  locale: Locale;
  hrefFor: (l: Locale) => Href;
  title: string;
  description: string;
  image?: AssetKey;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}): Metadata {
  const { locale, hrefFor, title, description } = opts;
  const canonical = urlFor(locale, hrefFor(locale));
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = urlFor(l, hrefFor(l));
  languages['x-default'] = urlFor(routing.defaultLocale, hrefFor(routing.defaultLocale));
  const image = img(opts.image ?? 'hero-products');
  const imageUrl = image.src.startsWith('http') ? image.src : `${SITE_URL}${image.src}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages },
    robots: opts.noindex || !IS_PRODUCTION ? { index: false, follow: !opts.noindex } : { index: true, follow: true },
    openGraph: {
      type: opts.type ?? 'website',
      url: canonical,
      siteName: 'Moroccan Private Label',
      title,
      description,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [{ url: imageUrl, width: image.width, height: image.height }],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime, modifiedTime: opts.modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [imageUrl] },
  };
}
