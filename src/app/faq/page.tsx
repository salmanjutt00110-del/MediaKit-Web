import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';
import ScrollToTop from '@/components/ScrollToTop';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Answers to common questions about downloading games, uploading releases, supported platforms, and system specs on MediaKit Gaming.',
};

export default function FaqPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1, padding: '64px 0' }}>
        <div className="app-container" style={{ maxWidth: '840px' }}>
          <div className="font-mono" style={{ fontSize: '0.75rem', color: '#38bdf8', fontWeight: 700, letterSpacing: '0.12em', marginBottom: '8px' }}>
            {'// VAULT KNOWLEDGE BASE'}
          </div>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.6rem)', fontWeight: 800, textTransform: 'uppercase', marginBottom: '24px' }}>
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
