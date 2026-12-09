/** Typographic wordmark. The previous site had no logo file (text only); this formalises it. */
export function Emblem({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <rect x="6" y="6" width="20" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="6" y="6" width="20" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.6" transform="rotate(45 16 16)" />
      <circle cx="16" cy="16" r="2.4" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <span className={`flex items-center gap-2.5 ${tone === 'light' ? 'text-white' : 'text-ink'}`} dir="ltr">
      <Emblem className={`h-7 w-7 ${tone === 'light' ? 'text-white' : 'text-brand'}`} />
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-light tracking-[-0.01em]">Moroccan</span>{' '}
        <span className="text-[0.95rem] font-bold tracking-[-0.02em]">Private Label</span>
      </span>
    </span>
  );
}
