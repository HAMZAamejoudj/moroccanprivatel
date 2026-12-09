// Fallback for requests outside any locale segment (rare: the proxy prefixes locales).
import Link from 'next/link';
import './globals.css';
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', background: '#f8f7f4', color: '#1d231f', display: 'grid', placeItems: 'center', minHeight: '100vh', margin: 0 }}>
        <main style={{ textAlign: 'center', padding: 24 }}>
          <p style={{ letterSpacing: '.16em', textTransform: 'uppercase', fontSize: 12, color: '#0d4a3a', fontWeight: 600 }}>Error 404</p>
          <h1 style={{ fontWeight: 400, fontSize: 32 }}>This page could not be found</h1>
          <Link href="/" style={{ color: '#0d4a3a', fontWeight: 600 }}>Moroccan Private Label — Home</Link>
        </main>
      </body>
    </html>
  );
}
