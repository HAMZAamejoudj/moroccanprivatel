'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { fmt } from '@/lib/format';

type Slide = { illustrative?: boolean; src: string; alt: string; caption: string; position?: string };
type Labels = { pause: string; play: string; prev: string; next: string; goTo: string; region: string };

const INTERVAL = 5000;

export function HeroSlider({ slides, labels }: { slides: Slide[]; labels: Labels }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));
  const touch = useRef<number | null>(null);
  const total = slides.length;

  // Load the remaining slides after first paint (keeps LCP on slide 1 only).
  useEffect(() => {
    const id = window.setTimeout(() => setLoaded(new Set(slides.map((_, i) => i))), 1200);
    return () => window.clearTimeout(id);
  }, [slides]);

  const go = useCallback((i: number) => setIndex(((i % total) + total) % total), [total]);

  useEffect(() => {
    if (hovered) return;
    const id = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, hovered, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={labels.region}
      className="img-frame relative aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-auto lg:h-full lg:min-h-[34rem]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        const rtl = document.documentElement.dir === 'rtl';
        if (Math.abs(dx) > 40) go(index + ((dx < 0) !== rtl ? 1 : -1));
        touch.current = null;
      }}
    >
      {slides.map((s, i) => (
        <div
          key={i}
          role="group"
          aria-roledescription="slide"
          aria-label={fmt(labels.goTo, { n: i + 1, total })}
          aria-hidden={i !== index}
          className={`slide absolute inset-0 ${i === index ? 'opacity-100' : 'opacity-0'}`}
        >
          {loaded.has(i) && (
            <Image
              src={s.src}
              alt={s.illustrative ? '' : s.alt}
              fill
              unoptimized
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'low'}
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="object-cover"
              style={s.position ? { objectPosition: s.position } : undefined}
            />
          )}
        </div>
      ))}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />

      <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
        <div className="mt-3 flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={fmt(labels.goTo, { n: i + 1, total })}
              aria-current={i === index ? 'true' : undefined}
              className="group flex h-6 items-center px-1"
            >
              <span className={`block h-[3px] rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-white' : 'w-4 bg-white/45 group-hover:bg-white/75'}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
