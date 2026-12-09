import localFont from 'next/font/local';

export const manrope = localFont({
  src: [
    { path: '../fonts/manrope-latin-wght-normal.woff2', weight: '200 800', style: 'normal' },
  ],
  variable: '--font-manrope',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Arial',
});

/** Arabic faces are declared in globals.css (unicode-range: Arabic only) and preloaded only on /ar pages. */
export const arabicPreloads = ['/fonts/plex-arabic-400.woff2', '/fonts/plex-arabic-700.woff2'];
