import { ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { StaticPathname } from '@/i18n/routing';

type Crumb = { label: string; href?: StaticPathname };
export function Breadcrumbs({ items, label }: { items: Crumb[]; label: string }) {
  return (
    <nav aria-label={label} className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60 rtl:-scale-x-100" aria-hidden />}
            {c.href ? <Link href={c.href} className="hover:text-brand">{c.label}</Link> : <span aria-current="page" className="text-ink">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
