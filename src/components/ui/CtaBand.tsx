import { ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { business } from '@/content/business-facts';
import { Photo } from './Photo';
import type { AssetKey } from '@/content/assets';

/** Closing conversion band — the only dark surface on the site, used once per page. */
export function CtaBand({ title, text, primary, whatsapp, image = 'packaging-argan', imageAlt = '' }: { title: string; text: string; primary: string; whatsapp: string; image?: AssetKey; imageAlt?: string }) {
  return (
    <section className="container-x pb-[clamp(4.5rem,9vw,8rem)]" aria-labelledby="cta-title">
      <div className="relative isolate overflow-hidden rounded-[var(--radius-xl)] bg-brand-deep text-white">
        <div className="absolute inset-0 -z-10 opacity-35">
          <Photo k={image} alt={imageAlt} sizes="100vw" className="object-cover" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-deep via-brand-deep/90 to-brand-deep/40 rtl:bg-gradient-to-l" />
        <div className="max-w-2xl px-7 py-16 sm:px-14 sm:py-20 lg:py-24">
          <h2 id="cta-title" className="h2 text-balance !font-light">{title}</h2>
          <p className="mt-5 max-w-xl text-lg text-white/80">{text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className="btn bg-white text-brand-deep hover:bg-canvas">{primary}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden /></Link>
            <a href={business.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn glass-dark hover:bg-white/20"><MessageCircle className="h-4 w-4" aria-hidden />{whatsapp}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
