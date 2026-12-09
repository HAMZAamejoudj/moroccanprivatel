import 'server-only';
import type { Dictionary } from '@/content/dictionaries/en';
import type { Locale } from '@/i18n/routing';
import { business } from '@/content/business-facts';

const loaders: Record<Locale, () => Promise<{ default: Dictionary }>> = {
  en: () => import('@/content/dictionaries/en'),
  fr: () => import('@/content/dictionaries/fr'),
  ar: () => import('@/content/dictionaries/ar'),
  es: () => import('@/content/dictionaries/es'),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return (await loaders[locale]()).default;
}

/** Replace {moq}, {year}, {n}, {total} placeholders. */
export function fill(s: string, vars: Record<string, string | number> = {}): string {
  const all: Record<string, string | number> = { moq: business.claims.moqPieces, year: new Date().getFullYear(), ...vars };
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in all ? String(all[k]) : m));
}
