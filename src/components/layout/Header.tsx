import type { Dictionary } from '@/content/dictionaries/en';
import type { Locale } from '@/i18n/routing';
import { slugTranslations } from '@/content/articles';
import { HeaderClient } from './HeaderClient';

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const n = t.common.nav;
  return (
    <HeaderClient
      locale={locale}
      nav={[
        { href: '/', label: n.home },
        { href: '/private-label', label: n.privateLabel },
        { href: '/products', label: n.products },
        { href: '/benefits', label: n.benefits },
        { href: '/blog', label: n.blog },
        { href: '/contact', label: n.contact },
      ]}
      cta={t.common.cta.startBrand}
      labels={{ openMenu: t.common.openMenu, closeMenu: t.common.closeMenu, language: t.common.language, mainNav: t.common.mainNav, languages: t.common.languages, skip: t.common.skipToContent }}
      slugMap={slugTranslations()}
    />
  );
}
