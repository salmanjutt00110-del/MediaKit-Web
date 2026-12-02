import React from 'react';
import PlayStoreHero from '@/components/PlayStoreHero';
import GameVault from '@/components/GameVault';
import PlatformsShowcase3D from '@/components/PlatformsShowcase3D';
import VaultBento3D from '@/components/VaultBento3D';
import CommunitySplit3D from '@/components/CommunitySplit3D';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import AnimationObserver from '@/components/AnimationObserver';
import { listGames } from '@/lib/games-store';
import {
  STORE_FAQS,
  buildFaqSchema,
  buildStorefrontCollectionSchema,
} from '@/lib/seo';

export const revalidate = 60;

export default async function HomePage() {
  const games = await listGames();
  const totalDownloads = games.reduce((sum, g) => sum + (g.downloadsCount || 0), 0);

  const collectionJsonLd = buildStorefrontCollectionSchema(games);
  const faqJsonLd = buildFaqSchema(STORE_FAQS);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([collectionJsonLd, faqJsonLd]),
        }}
      />
      <AnimationObserver />
      <Header />

      <main style={{ flex: 1 }}>
        <PlayStoreHero totalGames={games.length} totalDownloads={totalDownloads} />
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
