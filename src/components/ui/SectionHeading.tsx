import type { ReactNode } from 'react';

export function SectionHeading({
  eyebrow, title, description, id, align = 'start', as: As = 'h2', action,
}: { eyebrow?: string; title: ReactNode; description?: string; id?: string; align?: 'start' | 'center'; as?: 'h2' | 'h1'; action?: ReactNode }) {
  const center = align === 'center';
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${center ? 'text-center md:flex-col md:items-center' : ''}`}>
      <div className={`max-w-3xl ${center ? 'mx-auto' : ''}`}>
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <As id={id} className="h2 text-balance">{title}</As>
        {description && <p className="lead mt-5 max-w-2xl text-pretty">{description}</p>}
      </div>
      {action}
    </div>
  );
}
