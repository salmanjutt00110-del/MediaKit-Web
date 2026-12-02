import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GameDetailClient from '@/components/GameDetailClient';
import { getGameByIdOrSlug } from '@/lib/games-store';
import { SITE_URL, buildGameDetailSchema } from '@/lib/seo';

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

  const canonical = `${SITE_URL}/games/${game.slug}`;
  const ogImage = game.coverImage.startsWith('http')
    ? game.coverImage
    : `${SITE_URL}${game.coverImage.startsWith('/') ? '' : '/'}${game.coverImage}`;

  return {
    title: `${game.title} (${game.platform}) ${game.version} Download`,
    description: `${game.tagline} Download ${game.title} for ${game.platform} (${game.fileSize}) on MediaKit Gaming.`,
    keywords: [
      game.title,
      `${game.title} download`,
      `${game.title} ${game.platform}`,
      game.genre,
      game.developer,
      ...game.tags,
    ],
    alternates: {
      canonical,
    },
    openGraph: {
      type: 'article',
      url: canonical,
      title: `${game.title} (${game.platform}) — MediaKit Gaming`,
      description: game.tagline,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${game.title} (${game.platform}) Download`,
      description: game.tagline,
      images: [ogImage],
    },
  };
}

export default async function GameDetailPage({ params }: Props) {
  const { slug } = await params;
  const game = await getGameByIdOrSlug(slug);
  if (!game) {
    notFound();
  }

  const jsonLd = buildGameDetailSchema(game);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main style={{ flex: 1 }}>
        <GameDetailClient initialGame={game} />
      </main>
      <Footer />
    </div>
  );
}
