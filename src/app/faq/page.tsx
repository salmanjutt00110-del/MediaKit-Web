import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FAQ3D from '@/components/FAQ3D';
import ScrollToTop from '@/components/ScrollToTop';
import AnimationObserver from '@/components/AnimationObserver';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Answers to common questions about downloading games, uploading releases, supported platforms, and system specs on MediaKit Gaming.',
};

export default function FaqPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AnimationObserver />
      <Header />
      <main style={{ flex: 1 }}>
        <FAQ3D />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
