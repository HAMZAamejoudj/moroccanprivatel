import Image from 'next/image';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Dictionary } from '@/content/dictionaries/en';
import { business } from '@/content/business-facts';
import { img, type AssetKey } from '@/content/assets';
import { fill } from '@/lib/dictionary';

function LogoChip({ k, name }: { k: AssetKey; name: string }) {
  const r = img(k);
  return (
    <li className="flex h-14 w-28 items-center justify-center rounded-xl border border-ink bg-ink px-3">
      <Image src={r.src} alt={name} width={r.width} height={r.height} sizes="112px" className="max-h-8 w-auto object-contain" />
    </li>
  );
}

const Social = {
  facebook: (p: { className?: string }) => (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" /></svg>),
  instagram: (p: { className?: string }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" /></svg>),
  tiktok: (p: { className?: string }) => (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}><path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v2.6c-1.4.1-2.7-.3-3.9-1.1v5.9c0 3.4-2.6 5.8-5.8 5.8S5 17.6 5 14.4c0-3.5 3-6 6.5-5.5v2.8c-1.7-.4-3.6.7-3.6 2.7 0 1.6 1.3 2.8 2.9 2.8 1.7 0 2.9-1.2 2.9-3.2V3h2.9Z" /></svg>),
};

export function Footer({ t }: { t: Dictionary }) {
  const f = t.common.footer;
  const n = t.common.nav;
  return (
    <footer className="mt-auto border-t border-line">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="md:col-span-5">
          <img src="/moroccan-private-label.svg" alt="Moroccan Private Label" className="h-28 w-auto" />
          <p className="mt-6 max-w-sm text-muted">{f.tagline}</p>
          <ul className="mt-6 flex gap-2" aria-label={f.follow}>
            {(['facebook', 'instagram', 'tiktok'] as const).map((s) => {
              const Icon = Social[s];
              return (
                <li key={s}>
                  <a href={business.social[s]} target="_blank" rel="noopener noreferrer" aria-label={s[0].toUpperCase() + s.slice(1)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-brand hover:text-brand">
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <nav className="md:col-span-3" aria-label={f.explore}>
          <p className="eyebrow !text-muted">{f.explore}</p>
          <ul className="mt-5 space-y-3 text-[0.9375rem]">
            <li><Link href="/" className="hover:text-brand">{n.home}</Link></li>
            <li><Link href="/private-label" className="hover:text-brand">{n.privateLabel}</Link></li>
            <li><Link href="/products" className="hover:text-brand">{n.products}</Link></li>
            <li><Link href="/benefits" className="hover:text-brand">{n.benefits}</Link></li>
            <li><Link href="/blog" className="hover:text-brand">{n.blog}</Link></li>
            <li><Link href="/contact" className="hover:text-brand">{n.contact}</Link></li>
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="eyebrow !text-muted">{f.contact}</p>
          <ul className="mt-5 space-y-3.5 text-[0.9375rem]">
            <li><a href={`mailto:${business.email}`} className="flex items-center gap-3 hover:text-brand"><Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden />{business.email}</a></li>
            <li><a href={`tel:${business.phoneE164}`} className="flex items-center gap-3 hover:text-brand"><Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden /><span dir="ltr">{business.phoneDisplay}</span></a></li>
            <li className="flex gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden /><address className="not-italic" dir="ltr">{business.address.street}, {business.address.postalCode} {business.address.city}, {business.address.country}</address></li>
          </ul>
        </div>
      </div>
      <div className="container-x grid gap-8 border-t border-line py-10 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{f.payment}</p>
          <ul className="flex flex-wrap gap-2">{business.paymentMethods.map((p) => <LogoChip key={p.asset} k={p.asset} name={p.name} />)}</ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{f.shipping}</p>
          <ul className="flex flex-wrap gap-2">{business.shippingPartners.map((p) => <LogoChip key={p.asset} k={p.asset} name={p.name} />)}</ul>
        </div>
      </div>
      <div className="container-x flex flex-col justify-between gap-2 border-t border-line py-6 text-sm text-muted sm:flex-row">
        <p>{fill(f.rights)}</p>
        <p>{f.madeIn}</p>
      </div>
    </footer>
  );
}
