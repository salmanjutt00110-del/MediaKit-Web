import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for MediaKit Gaming.',
};

export default function TermsPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1, padding: '64px 0' }}>
        <div className="app-container" style={{ maxWidth: '840px' }}>
          <h1 className="font-display" style={{ fontSize: '2.3rem', fontWeight: 800, marginBottom: '12px' }}>
            Terms of <span className="gradient-text-gaming">Service</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '28px' }}>
            Guidelines for browsing, downloading, and publishing content on MediaKit Gaming.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            <section style={{ padding: '24px', borderRadius: '16px', background: 'var(--bg-surface)', border: '1px solid var(--border-light)' }}>
              <h2 className="font-display" style={{ color: 'var(--text-primary)', fontSize: '1.2rem', marginBottom: '8px' }}>
                1. Authorized Distribution
              </h2>
              <p>
                Only authorized, properly licensed, freeware, open-source, or creator-owned game builds and mods may be published in the MediaKit Gaming vault.
              </p>
            </section>

            <section style={{ padding: '24px', borderRadius: '16px', background: 'var(--bg-surface)', border: '1px solid var(--border-light)' }}>
              <h2 className="font-display" style={{ color: 'var(--text-primary)', fontSize: '1.2rem', marginBottom: '8px' }}>
                2. System Compatibility
              </h2>
              <p>
                Players are responsible for verifying listed OS, CPU, RAM, GPU, and storage requirements prior to downloading and installing game files.
              </p>
            </section>

            <section style={{ padding: '24px', borderRadius: '16px', background: 'var(--bg-surface)', border: '1px solid var(--border-light)' }}>
              <h2 className="font-display" style={{ color: 'var(--text-primary)', fontSize: '1.2rem', marginBottom: '8px' }}>
                3. Takedown &amp; Copyright Notices
              </h2>
              <p>
                MediaKit Gaming respects intellectual property rights. If you are a rights holder and need a release reviewed or removed, contact us via the Contact page for immediate attention.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
