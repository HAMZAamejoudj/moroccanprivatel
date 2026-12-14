import type { Locale } from '@/i18n/routing';
import type { AssetKey } from '@/content/assets';

export type ArticleCategory = 'launch' | 'sourcing' | 'packaging' | 'ingredients' | 'compliance';

export type ArticleMeta = {
  key: string;
  category: ArticleCategory;
  image: AssetKey;
  published: string; // ISO date — genuine publication date of this version of the site
  updated: string;
  featured?: boolean;
  related: string[];
  slugs: Record<Locale, string>;
};

export type ArticleBody = {
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  imageAlt: string;
  /** Markdown. H2/H3 only (the H1 is the title). Internal links use source paths (/private-label, /blog/<key>) — localized at render. */
  body: string;
};

const LAUNCH = '2026-12-08';

export const articles: ArticleMeta[] = [
  {
    key: 'start-brand', category: 'launch', image: 'hero-products', published: LAUNCH, updated: LAUNCH, featured: true,
    related: ['private-vs-white', 'supplier', 'documents'],
    slugs: { en: 'start-moroccan-private-label-skincare-brand', ar: 'start-moroccan-private-label-skincare-brand', fr: 'creer-marque-cosmetique-marocaine-marque-privee', es: 'crear-marca-cosmetica-marroqui-marca-propia' },
  },
  {
    key: 'private-vs-white', category: 'launch', image: 'packaging-argan', published: LAUNCH, updated: LAUNCH,
    related: ['start-brand', 'supplier', 'argan-line'],
    slugs: { en: 'private-label-vs-white-label-vs-oem-cosmetics', ar: 'private-label-vs-white-label-vs-oem-cosmetics', fr: 'marque-privee-marque-blanche-oem-cosmetiques', es: 'marca-propia-marca-blanca-oem-cosmetica' },
  },
  {
    key: 'supplier', category: 'sourcing', image: 'sourcing-powders', published: LAUNCH, updated: LAUNCH,
    related: ['documents', 'start-brand', 'private-vs-white'],
    slugs: { en: 'choose-private-label-cosmetics-supplier-morocco', ar: 'choose-private-label-cosmetics-supplier-morocco', fr: 'choisir-fournisseur-cosmetiques-marque-privee-maroc', es: 'elegir-proveedor-cosmetica-marca-propia-marruecos' },
  },
  {
    key: 'packaging', category: 'packaging', image: 'brand-packaging-concept', published: LAUNCH, updated: LAUNCH,
    related: ['argan-line', 'prickly-pear', 'hammam'],
    slugs: { en: 'cosmetic-packaging-guide-oils-clays-soaps', ar: 'cosmetic-packaging-guide-oils-clays-soaps', fr: 'guide-emballage-cosmetique-huiles-argiles-savons', es: 'guia-envases-cosmeticos-aceites-arcillas-jabones' },
  },
  {
    key: 'argan-line', category: 'ingredients', image: 'argan-nuts', published: LAUNCH, updated: LAUNCH,
    related: ['prickly-pear', 'packaging', 'documents'],
    slugs: { en: 'launch-argan-oil-skincare-line', ar: 'launch-argan-oil-skincare-line', fr: 'lancer-gamme-soins-huile-argan', es: 'lanzar-linea-cosmetica-aceite-argan' },
  },
  {
    key: 'prickly-pear', category: 'ingredients', image: 'prickly-pear-blog', published: LAUNCH, updated: LAUNCH,
    related: ['argan-line', 'packaging', 'supplier'],
    slugs: { en: 'prickly-pear-seed-oil-private-label-collection', ar: 'prickly-pear-seed-oil-private-label-collection', fr: 'collection-huile-figue-de-barbarie-marque-privee', es: 'coleccion-aceite-semilla-higo-chumbo-marca-propia' },
  },
  {
    key: 'documents', category: 'compliance', image: 'cooperative', published: LAUNCH, updated: LAUNCH,
    related: ['supplier', 'start-brand', 'packaging'],
    slugs: { en: 'cosmetic-supplier-documents-coa-sds-inci', ar: 'cosmetic-supplier-documents-coa-sds-inci', fr: 'documents-fournisseur-cosmetique-coa-fds-inci', es: 'documentos-proveedor-cosmetico-coa-fds-inci' },
  },
  {
    key: 'hammam', category: 'ingredients', image: 'black-soap', published: LAUNCH, updated: LAUNCH,
    related: ['packaging', 'start-brand', 'argan-line'],
    slugs: { en: 'private-label-hammam-spa-collection', ar: 'private-label-hammam-spa-collection', fr: 'collection-hammam-spa-marque-privee', es: 'coleccion-hammam-spa-marca-propia' },
  },
];

export const articleByKey = (k: string) => articles.find((a) => a.key === k);
export const articleBySlug = (locale: Locale, slug: string) => articles.find((a) => a.slugs[locale] === slug);

/** Client-safe slug map for the language switcher: slug -> { locale: slug } */
export function slugTranslations(): Record<string, Record<Locale, string>> {
  const out: Record<string, Record<Locale, string>> = {};
  for (const a of articles) for (const s of Object.values(a.slugs)) out[s] = a.slugs;
  return out;
}

export async function getArticleBody(locale: Locale, key: string): Promise<ArticleBody> {
  const mod = await import(`./${locale}/${key}.ts`);
  return mod.default as ArticleBody;
}

export function readingTime(markdown: string, locale: Locale): number {
  const words = markdown.split(/\s+/).filter(Boolean).length;
  const wpm = locale === 'ar' ? 180 : 220;
  return Math.max(3, Math.round(words / wpm));
}
