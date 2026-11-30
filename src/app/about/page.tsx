import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import AnimationObserver from '@/components/AnimationObserver';

export const metadata: Metadata = {
  title: 'About MediaKit Gaming',
  description:
    'Learn how MediaKit Gaming delivers curated PC, Android, macOS, Linux, and indie game builds with fast direct downloads and transparent specs.',
};

export default function AboutPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AnimationObserver />
      <Header />

      <main style={{ flex: 1, padding: '64px 0' }}>
        <div className="app-container" style={{ maxWidth: '860px' }}>
          <h1
            className="font-display"
            style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '16px' }}
          >
            About <span className="gradient-text-gaming">MediaKit Gaming</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '28px' }}>
            MediaKit Gaming is a modern 3D-powered gaming distribution portal built so creators can publish game releases cleanly and players can inspect system requirements, preview screenshots, and download builds without popup ads or broken links.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '18px',
              marginBottom: '32px',
            }}
          >
            {[
              {
                title: 'Curated Releases Only',
                desc: 'Every title in the vault is individually uploaded and reviewed with version tags, file sizes, and hardware specs.',
              },
              {
                title: 'Fast Direct & Mirror Delivery',
                desc: 'Hosted directly on global edge CDN storage alongside optional verified external mirrors for massive builds.',
              },
              {
                title: 'Multi-Platform Support',
                desc: 'Dedicated categories for PC Windows, Android APK, macOS, Linux, Browser/WebGL, and Mods.',
              },
            ].map((card) => (
              <div
                key={card.title}
                style={{
                  padding: '24px',
                  borderRadius: '18px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-card)',
                }}
              >
                <h2 className="font-display" style={{ fontSize: '1.18rem', fontWeight: 800, marginBottom: '8px' }}>
                  {card.title}
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/#vault" className="btn-gaming-primary">
              Browse Game Vault
            </Link>
            <Link href="/admin" className="btn-gaming-ghost">
              Creator Upload Studio
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
