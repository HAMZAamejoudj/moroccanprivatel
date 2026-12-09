import { defineRouting } from 'next-intl/routing';

export const locales = ['en', 'fr', 'ar', 'es'] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  // Stable, crawlable URLs: never redirect visitors by browser language.
  localeDetection: false,
  alternateLinks: false, // hreflang is emitted in <head> via the Metadata API
  pathnames: {
    '/': '/',
    '/private-label': { en: '/private-label', fr: '/marque-privee', ar: '/private-label', es: '/marca-privada' },
    '/products': { en: '/products', fr: '/produits', ar: '/products', es: '/productos' },
    '/products/[slug]': { en: '/products/[slug]', fr: '/produits/[slug]', ar: '/products/[slug]', es: '/productos/[slug]' },
    '/benefits': { en: '/benefits', fr: '/bienfaits', ar: '/benefits', es: '/beneficios' },
    '/blog': '/blog',
    '/blog/[slug]': '/blog/[slug]',
    '/contact': { en: '/contact', fr: '/contact', ar: '/contact', es: '/contacto' },
    '/privacy-policy': { en: '/privacy-policy', fr: '/politique-de-confidentialite', ar: '/privacy-policy', es: '/politica-de-privacidad' },
    '/legal-notice': { en: '/legal-notice', fr: '/mentions-legales', ar: '/legal-notice', es: '/aviso-legal' },
  },
});

export type AppPathname = keyof typeof routing.pathnames;
export const rtlLocales: Locale[] = ['ar'];
export const isRtl = (l: string) => (rtlLocales as string[]).includes(l);
export type StaticPathname = Exclude<AppPathname, '/blog/[slug]' | '/products/[slug]'>;
