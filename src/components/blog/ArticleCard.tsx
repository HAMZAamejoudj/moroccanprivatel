import { Link } from '@/i18n/navigation';
import { Photo } from '@/components/ui/Photo';
import type { AssetKey } from '@/content/assets';

export type CardData = { slug: string; title: string; excerpt: string; image: AssetKey; imageAlt: string; category: string; minutes: string; date: string; dateIso: string };

export function ArticleCard({ a, headingLevel = 'h3', large = false }: { a: CardData; headingLevel?: 'h2' | 'h3'; large?: boolean }) {
  const H = headingLevel;
  return (
    <article className="group relative flex flex-col">
      <div className="img-frame aspect-video">
        <Photo k={a.image} alt={a.imageAlt} sizes={large ? '(min-width:1024px) 60vw, 100vw' : '(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw'} className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]" />
      </div>
      <div className="mt-5 flex items-center gap-3 text-[0.8125rem] text-muted">
        <span className="font-semibold text-brand">{a.category}</span>
        <span aria-hidden className="h-3 w-px bg-line" />
        <span>{a.minutes}</span>
      </div>
      <H className={`mt-2.5 text-balance font-semibold tracking-[-0.015em] ${large ? 'text-2xl sm:text-[1.875rem] sm:leading-tight' : 'text-[1.1875rem] leading-snug'}`}>
        <Link href={{ pathname: '/blog/[slug]', params: { slug: a.slug } }} className="after:absolute after:inset-0 group-hover:text-brand">
          {a.title}
        </Link>
      </H>
      <p className={`mt-2.5 text-muted ${large ? 'text-lg' : 'line-clamp-3 text-[0.9375rem]'}`}>{a.excerpt}</p>
    </article>
  );
}
