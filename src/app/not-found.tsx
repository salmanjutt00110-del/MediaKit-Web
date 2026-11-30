import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: '404 - Arena Not Found',
  description: 'This page could not be found on MediaKit Gaming.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px 20px',
        }}
      >
        <div
          style={{
            maxWidth: '580px',
            width: '100%',
            textAlign: 'center',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-card)',
            borderRadius: '24px',
            padding: '44px 28px',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <Image
            src="/logo.png"
            alt="MediaKit Gaming Logo"
            width={110}
            height={86}
            style={{ margin: '0 auto 18px', objectFit: 'contain' }}
          />
          <div
            className="font-mono"
            style={{
              color: 'var(--brand-red)',
              fontWeight: 700,
              fontSize: '0.88rem',
              marginBottom: '8px',
            }}
          >
            ERROR 404 // LEVEL NOT FOUND
          </div>
          <h1 className="font-display" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '10px' }}>
            Player Spawn Missed
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '26px' }}>
            The route or game title you requested does not exist in the vault. Head back to the main arena.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" className="btn-gaming-primary">
              Return to MediaKit Gaming
            </Link>
            <Link href="/#vault" className="btn-gaming-ghost">
              Open Game Vault
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
