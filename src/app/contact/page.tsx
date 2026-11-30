import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactSection3D from '@/components/ContactSection3D';
import ScrollToTop from '@/components/ScrollToTop';
import AnimationObserver from '@/components/AnimationObserver';

export const metadata: Metadata = {
  title: 'Contact & Game Requests',
  description:
    'Request a game upload, report a broken link, or contact the MediaKit Gaming team.',
};

export default function ContactPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AnimationObserver />
      <Header />
      <main style={{ flex: 1 }}>
        <ContactSection3D />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
