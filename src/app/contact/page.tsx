import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GameRequestForm from '@/components/GameRequestForm';
import ScrollToTop from '@/components/ScrollToTop';
import { SITE_URL, buildBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact & Request a Game',
  description:
    'Request a PC game, Android APK, or mod upload, report a broken link, or contact the MediaKit Gaming team.',
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: 'Request a Game | MediaKit Gaming',
    description: 'Submit game title requests and support questions directly to MediaKit Gaming.',
    url: `${SITE_URL}/contact`,
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function ContactPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Header />
      <main style={{ flex: 1, padding: '56px 0' }}>
        <div className="app-container" style={{ maxWidth: '720px' }}>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.5rem)', fontWeight: 800, marginBottom: '10px' }}>
            Request a Game or <span className="gradient-text-gaming">Contact Support</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '22px' }}>
            Send a game title request or report an issue directly to the Creator Studio inbox.
          </p>
          <GameRequestForm />
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
