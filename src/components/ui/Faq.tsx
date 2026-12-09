import { Plus } from 'lucide-react';

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it) => (
        <details key={it.q} className="group py-1">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[1.0625rem] font-semibold [&::-webkit-details-marker]:hidden">
            <span>{it.q}</span>
            <Plus aria-hidden className="mt-1 h-5 w-5 shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" strokeWidth={1.6} />
          </summary>
          <p className="max-w-3xl pb-6 text-muted">{it.a}</p>
        </details>
      ))}
    </div>
  );
}
