import React from 'react';
import Header from '@/components/Header';
import Hero3D from '@/components/Hero3D';
import GameVault from '@/components/GameVault';
import PlatformsShowcase3D from '@/components/PlatformsShowcase3D';
import HowItWorks3D from '@/components/HowItWorks3D';
import Features3D from '@/components/Features3D';
import CreatorBanner3D from '@/components/CreatorBanner3D';
import FAQ3D from '@/components/FAQ3D';
import ContactSection3D from '@/components/ContactSection3D';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import AnimationObserver from '@/components/AnimationObserver';
import { listGames } from '@/lib/games-store';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const games = await listGames();
  const totalDownloads = games.reduce((sum, g) => sum + (g.downloadsCount || 0), 0);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <AnimationObserver />
      <Header />

      <main style={{ flex: 1 }}>
        <Hero3D totalGames={games.length} totalDownloads={totalDownloads} />
        <GameVault initialGames={games} />
        <PlatformsShowcase3D />
        <HowItWorks3D />
        <Features3D />
        <CreatorBanner3D />
        <FAQ3D />
        <ContactSection3D />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
