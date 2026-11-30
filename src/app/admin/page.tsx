import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdminStudio from '@/components/AdminStudio';

export const metadata: Metadata = {
  title: 'Creator Upload Studio',
  description: 'Upload and manage games on the MediaKit Gaming vault.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <AdminStudio />
      </main>
      <Footer />
    </div>
  );
}
