import Image from 'next/image';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Dictionary } from '@/content/dictionaries/en';
import { business } from '@/content/business-facts';
import { img, type AssetKey } from '@/content/assets';
import { fill } from '@/lib/dictionary';

const DARK_BG_LOGOS = new Set<AssetKey>(['pay-attijariwafa', 'pay-wise', 'pay-moneygram', 'ship-fedex']);

function LogoChip({ k, name }: { k: AssetKey; name: string }) {
  const r = img(k);
  const bg = DARK_BG_LOGOS.has(k) ? 'bg-stone-800 border-stone-800' : 'bg-white border-line';
  return (
    <li className={`flex h-16 w-36 items-center justify-center rounded-xl border px-3.5 ${bg}`}>
      <Image src={r.src} alt={name} width={r.width} height={r.height} sizes="144px" unoptimized className="max-h-10 w-auto object-contain" />
    </li>
  );
}

export function Footer({ t }: { t: Dictionary }) {
  const f = t.common.footer;
  const n = t.common.nav;
  return (
    <footer className="mt-auto border-t border-line">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="md:col-span-5">
          <img src="/moroccan-private-label.png" alt="Moroccan Private Label" className="h-36 w-auto" width={913} height={1100} />
          <p className="mt-6 max-w-sm text-muted">{f.tagline}</p>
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
        <div className="flex flex-wrap gap-x-4 gap-y-2"><Link href="/privacy-policy">{f.privacy}</Link><Link href="/legal-notice">{f.legalNotice}</Link><p>{f.madeIn}</p></div>
      </div>
    </footer>
  );
}
