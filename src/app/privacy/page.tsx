import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for MediaKit Gaming.',
};

export default function PrivacyPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1, padding: '64px 0' }}>
        <div className="app-container" style={{ maxWidth: '840px' }}>
          <h1 className="font-display" style={{ fontSize: '2.3rem', fontWeight: 800, marginBottom: '12px' }}>
            Privacy <span className="gradient-text-gaming">Policy</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '28px' }}>
            MediaKit Gaming respects visitor privacy and collects minimal operational data.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            <section style={{ padding: '24px', borderRadius: '16px', background: 'var(--bg-surface)', border: '1px solid var(--border-light)' }}>
              <h2 className="font-display" style={{ color: 'var(--text-primary)', fontSize: '1.2rem', marginBottom: '8px' }}>
                1. Browsing &amp; Downloads
              </h2>
              <p>
                Visitors can browse the Game Vault and download published releases without creating a user account. We track anonymous aggregate download counts per game title so creators can measure release popularity.
              </p>
            </section>

            <section style={{ padding: '24px', borderRadius: '16px', background: 'var(--bg-surface)', border: '1px solid var(--border-light)' }}>
              <h2 className="font-display" style={{ color: 'var(--text-primary)', fontSize: '1.2rem', marginBottom: '8px' }}>
                2. Game Request Submissions
              </h2>
              <p>
                When you submit a game request or support inquiry via our Contact form, the name, email, and message details you provide are stored solely so the site administrator can review and respond to your request.
              </p>
            </section>

            <section style={{ padding: '24px', borderRadius: '16px', background: 'var(--bg-surface)', border: '1px solid var(--border-light)' }}>
              <h2 className="font-display" style={{ color: 'var(--text-primary)', fontSize: '1.2rem', marginBottom: '8px' }}>
                3. Cookies &amp; Local Storage
              </h2>
              <p>
                We store your Dark/Light theme preference in browser LocalStorage. Administrative sessions use an HTTP-only signed cookie exclusively for Creator Studio access.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
