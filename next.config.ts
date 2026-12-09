import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: { inlineCss: true },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'moroccanprivatelabel.com' },
      { protocol: 'https', hostname: 'www.moroccanorganica.com' },
    ],
  },
  async headers() {
    const h = [...securityHeaders];
    // Keep staging / preview deployments out of search indexes.
    if (process.env.NEXT_PUBLIC_SITE_ENV !== 'production') h.push({ key: 'X-Robots-Tag', value: 'noindex, nofollow' });
    return [
      { source: '/:path*', headers: h },
      { source: '/fonts/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }] },
    ];
  },
  async redirects() {
    return [
      // Old single-page anchors were fragments (not crawled as URLs). Legacy/likely inbound paths:
      { source: '/wholesale', destination: '/private-label', permanent: true },
      { source: '/ingredients', destination: '/benefits', permanent: true },
      { source: '/about', destination: '/', permanent: true },
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/:path*', destination: '/:path*', permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
