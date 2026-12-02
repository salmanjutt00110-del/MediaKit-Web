import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';
import ScrollToTop from '@/components/ScrollToTop';
import { SITE_URL, STORE_FAQS, buildBreadcrumbSchema, buildFaqSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'FAQ — Downloads, APK Installs & Game Uploads',
  description:
    'Frequently asked questions about downloading PC games, installing Android APKs, uploading releases, and verifying compatibility on MediaKit Gaming.',
  alternates: { canonical: `${SITE_URL}/faq` },
  openGraph: {
    title: 'FAQ | MediaKit Gaming',
    description:
      'Answers about direct game downloads, Android APKs, system compatibility, and Creator Studio uploads.',
    url: `${SITE_URL}/faq`,
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function FaqPage() {
  const faqSchema = buildFaqSchema(STORE_FAQS);
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([faqSchema, breadcrumb]),
        }}
      />
      <Header />
      <main style={{ flex: 1, padding: '56px 0' }}>
        <div className="app-container" style={{ maxWidth: '840px' }}>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.5rem)', fontWeight: 800, marginBottom: '20px' }}>
            Frequently Asked <span className="gradient-text-gaming">Questions</span>
          </h1>
          <FaqAccordion />
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
