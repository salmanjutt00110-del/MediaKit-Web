import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GameDetailClient from '@/components/GameDetailClient';
import { getGameByIdOrSlug } from '@/lib/games-store';

export const dynamic = 'force-dynamic';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = await getGameByIdOrSlug(slug);
  if (!game) {
    return { title: 'Game Not Found' };
  }
  return {
    title: `${game.title} (${game.platform}) Download`,
    description: game.tagline,
    openGraph: {
      title: `${game.title} — MediaKit Gaming`,
      description: game.tagline,
      images: [game.coverImage],
    },
  };
}

export default async function GameDetailPage({ params }: Props) {
  const { slug } = await params;
  const game = await getGameByIdOrSlug(slug);
  if (!game) {
    notFound();
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <GameDetailClient initialGame={game} />
      </main>
      <Footer />
    </div>
  );
}
