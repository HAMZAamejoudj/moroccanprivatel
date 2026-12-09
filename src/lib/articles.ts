import 'server-only';
import { articles, getArticleBody, readingTime, type ArticleMeta } from '@/content/articles';
import type { Locale } from '@/i18n/routing';
import type { Dictionary } from '@/content/dictionaries/en';
import type { CardData } from '@/components/blog/ArticleCard';
import { fill } from './dictionary';

const dateLocales: Record<Locale, string> = { en: 'en-GB', fr: 'fr-FR', ar: 'ar-MA', es: 'es-ES' };
export const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(dateLocales[locale], { day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn' }).format(new Date(iso));

export async function cardFor(meta: ArticleMeta, locale: Locale, t: Dictionary): Promise<CardData> {
  const body = await getArticleBody(locale, meta.key);
  return {
    slug: meta.slugs[locale],
    title: body.title,
    excerpt: body.excerpt,
    image: meta.image,
    imageAlt: body.imageAlt,
    category: t.blog.categories[meta.category],
    minutes: fill(t.common.minRead, { n: readingTime(body.body, locale) }),
    date: formatDate(meta.published, locale),
    dateIso: meta.published,
  };
}

export async function allCards(locale: Locale, t: Dictionary) {
  return Promise.all(articles.map(async (m) => ({ meta: m, card: await cardFor(m, locale, t) })));
}
