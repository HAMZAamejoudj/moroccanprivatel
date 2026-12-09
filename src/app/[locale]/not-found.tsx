import { getLocale } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getDictionary } from '@/lib/dictionary';

export default async function NotFound() {
  const locale = (await getLocale()) as Locale;
  const t = await getDictionary(locale);
  const n = t.common.nav;
  return (
    <section className="container-x section !pt-36">
      <title>{t.meta.notFound.title}</title>
      <meta name="robots" content="noindex" />
      <div className="max-w-2xl">
        <p className="eyebrow">{t.notFound.eyebrow}</p>
        <h1 className="h2 mt-4">{t.notFound.title}</h1>
        <p className="lead mt-5">{t.notFound.text}</p>
        <Link href="/" className="btn btn-primary mt-8">{t.notFound.home}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden /></Link>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6">
          {([['/private-label', n.privateLabel], ['/benefits', n.benefits], ['/blog', n.blog], ['/contact', n.contact]] as const).map(([href, label]) => (
            <li key={href}><Link href={href} className="btn-link">{label}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
