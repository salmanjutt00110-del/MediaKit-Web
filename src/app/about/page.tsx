import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { SITE_URL, buildBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'About MediaKit Gaming',
  description:
    'Learn how MediaKit Gaming delivers curated PC Windows games, Android APKs, macOS, Linux, and mods with Play Safe verification and transparent system specs.',
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: 'About MediaKit Gaming',
    description:
      'Learn how MediaKit Gaming curates and delivers verified game builds across PC, Android, macOS, Linux, and Mods.',
    url: `${SITE_URL}/about`,
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function AboutPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Header />

      <main style={{ flex: 1, padding: '56px 0' }}>
        <div className="app-container" style={{ maxWidth: '880px' }}>
          <h1
            className="font-display"
            style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.6rem)', fontWeight: 800, marginBottom: '14px' }}
          >
            About <span className="gradient-text-gaming">MediaKit Gaming</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: 1.75, marginBottom: '26px' }}>
            MediaKit Gaming is a Play Store-inspired game distribution platform built so creators can publish PC, Android APK, macOS, Linux, WebGL, and Mod builds cleanly while players inspect compatibility specs, preview screenshots, and download safely without adware popups.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '16px',
              marginBottom: '28px',
            }}
          >
            {[
              {
                title: 'Curated Storefront',
                desc: 'Every release is added individually with verified version numbers, file sizes, screenshots, and clear hardware requirements.',
              },
              {
                title: 'Fast CDN & Mirror Delivery',
                desc: 'Hosted directly on Vercel Blob edge storage alongside optional external cloud mirrors for oversized PC packages.',
              },
              {
                title: 'Cross-Platform Discovery',
                desc: 'Dedicated category and platform pages make finding PC Windows, Android APK, macOS, Linux, and Mod builds effortless.',
              },
            ].map((card) => (
              <div
                key={card.title}
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-card)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <h2 className="font-display" style={{ fontSize: '1.12rem', fontWeight: 800, marginBottom: '8px' }}>
                  {card.title}
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/#store-catalog" className="btn-play-install">
              Browse Game Store
            </Link>
            <Link href="/admin" className="btn-gaming-ghost">
              Open Creator Studio
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
