import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GameRequestForm from '@/components/GameRequestForm';
import ScrollToTop from '@/components/ScrollToTop';

export const metadata: Metadata = {
  title: 'Contact & Game Requests',
  description:
    'Request a game upload, report a broken link, or contact the MediaKit Gaming team.',
};

export default function ContactPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1, padding: '64px 0' }}>
        <div className="app-container" style={{ maxWidth: '720px' }}>
          <div className="font-mono" style={{ fontSize: '0.75rem', color: '#ff3b5c', fontWeight: 700, letterSpacing: '0.12em', marginBottom: '8px' }}>
            {'// REQUEST TERMINAL'}
          </div>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.6rem)', fontWeight: 800, textTransform: 'uppercase', marginBottom: '12px' }}>
            Request a Game or <span className="gradient-text-gaming">Support</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Send a game title request or link issue directly to the Creator Studio inbox.
          </p>
          <GameRequestForm />
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
