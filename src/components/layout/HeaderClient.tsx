'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { ArrowUpRight, Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { Link, usePathname, getPathname } from '@/i18n/navigation';
import { locales, type AppPathname, type StaticPathname, type Locale } from '@/i18n/routing';
import { Wordmark } from '@/components/ui/Wordmark';

type NavItem = { href: StaticPathname; label: string };
type Props = {
  locale: Locale;
  nav: NavItem[];
  cta: string;
  labels: { openMenu: string; closeMenu: string; language: string; mainNav: string; languages: Record<Locale, string>; skip: string };
  slugMap: Record<string, Record<Locale, string>>;
};

function useLocalizedHref(slugMap: Props['slugMap']) {
  const pathname = usePathname();
  const params = useParams<{ slug?: string }>();
  return (target: Locale) => {
    if (pathname === '/blog/[slug]' && params.slug) {
      const slug = slugMap[decodeURIComponent(params.slug)]?.[target];
      return slug ? { pathname: '/blog/[slug]' as const, params: { slug } } : ('/blog' as const);
    }
    if (pathname === '/products/[slug]' && params.slug) {
      return { pathname: '/products/[slug]' as const, params: { slug: String(params.slug) } };
    }
    return pathname as Exclude<AppPathname, '/blog/[slug]' | '/products/[slug]'>;
  };
}

function LanguageMenu({ locale, labels, slugMap, compact = false }: Pick<Props, 'locale' | 'labels' | 'slugMap'> & { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const hrefFor = useLocalizedHref(slugMap);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  if (compact) {
    return (
      <ul className="grid grid-cols-2 gap-2" aria-label={labels.language}>
        {locales.map((l) => (
          <li key={l}>
            <a href={getPathname({ locale: l, href: hrefFor(l) })} hrefLang={l} lang={l} aria-current={l === locale ? 'true' : undefined}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium ${l === locale ? 'border-brand bg-brand-soft text-brand' : 'border-line bg-white'}`}>
              {labels.languages[l]} {l === locale && <Check className="h-4 w-4" aria-hidden />}
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="true" aria-label={`${labels.language}: ${labels.languages[locale]}`}
        className="flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-ink transition-colors hover:bg-white/70">
        <Globe className="h-4 w-4" strokeWidth={1.7} aria-hidden />
        <span className="uppercase">{locale}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open && (
        <ul className="glass absolute end-0 top-12 z-50 w-48 overflow-hidden rounded-2xl p-1.5" role="list">
          {locales.map((l) => (
            <li key={l}>
              <a href={getPathname({ locale: l, href: hrefFor(l) })} hrefLang={l} lang={l} onClick={() => setOpen(false)} aria-current={l === locale ? 'true' : undefined}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors hover:bg-white/80 ${l === locale ? 'font-semibold text-brand' : 'text-ink'}`}>
                <span>{labels.languages[l]}</span>
                {l === locale && <Check className="h-4 w-4" aria-hidden />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function HeaderClient({ locale, nav, cta, labels, slugMap }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) { setPrevPath(pathname); setOpen(false); }
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href: StaticPathname) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded-full bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4">{labels.skip}</a>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className={`container-x !px-0`}>
          <div className={`flex h-28 items-center justify-between gap-4 rounded-full ps-6 pe-3 transition-all duration-500 ${scrolled || open ? 'glass' : 'border border-transparent'}`}>
            <Link href="/" className="shrink-0 rounded-full">
              <img src="/moroccan-private-label.svg" alt="Moroccan Private Label" className="h-24 w-auto" />
            </Link>
            <nav aria-label={labels.mainNav} className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} aria-current={isActive(n.href) ? 'page' : undefined}
                      className={`relative rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors hover:text-brand ${isActive(n.href) ? 'text-brand' : 'text-ink/85'}`}>
                      {n.label}
                      {isActive(n.href) && <span aria-hidden className="absolute inset-x-4 -bottom-0.5 h-px bg-brand" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-1.5">
              <div className="hidden sm:block"><LanguageMenu locale={locale} labels={labels} slugMap={slugMap} /></div>
              <Link href="/contact" className="btn btn-primary hidden !min-h-11 !px-5 sm:inline-flex">
                {cta}
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
              </Link>
              <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/70 lg:hidden"
                onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? labels.closeMenu : labels.openMenu}>
                {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
              </button>
            </div>
          </div>
          {open && (
            <div id="mobile-menu" className="glass mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl p-5 lg:hidden">
              <nav aria-label={labels.mainNav}>
                <ul className="flex flex-col">
                  {nav.map((n) => (
                    <li key={n.href} className="border-b border-line/70 last:border-0">
                      <Link href={n.href} aria-current={isActive(n.href) ? 'page' : undefined}
                        className={`flex items-center justify-between py-4 text-xl font-light ${isActive(n.href) ? 'font-semibold text-brand' : ''}`}>
                        {n.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-5"><LanguageMenu compact locale={locale} labels={labels} slugMap={slugMap} /></div>
              <Link href="/contact" className="btn btn-primary mt-5 w-full">{cta}</Link>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
