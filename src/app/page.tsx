import React from 'react';
import Header from '@/components/Header';
import Hero3D from '@/components/Hero3D';
import GameVault from '@/components/GameVault';
import PlatformsShowcase3D from '@/components/PlatformsShowcase3D';
import VaultBento3D from '@/components/VaultBento3D';
import CommunitySplit3D from '@/components/CommunitySplit3D';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import AnimationObserver from '@/components/AnimationObserver';
import { listGames } from '@/lib/games-store';

export const revalidate = 60;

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
        <VaultBento3D />
        <CommunitySplit3D />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
