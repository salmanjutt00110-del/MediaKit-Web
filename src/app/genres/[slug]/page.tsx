import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GameVault from '@/components/GameVault';
import ScrollToTop from '@/components/ScrollToTop';
import AnimationObserver from '@/components/AnimationObserver';
import { listGames } from '@/lib/games-store';
import {
  GENRE_SEO_MAP,
  SITE_URL,
  buildBreadcrumbSchema,
  findGenreSeo,
} from '@/lib/seo';

export const revalidate = 60;

export function generateStaticParams() {
  return GENRE_SEO_MAP.map((item) => ({ slug: item.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = findGenreSeo(slug);
  if (!meta) return { title: 'Category Not Found' };

  const canonical = `${SITE_URL}/genres/${meta.slug}`;
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonical,
      images: [`${SITE_URL}/og-image.png`],
    },
  };
}

export default async function GenreHubPage({ params }: Props) {
  const { slug } = await params;
  const meta = findGenreSeo(slug);
  if (!meta) notFound();

  const games = await listGames({ genre: meta.genre });
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: meta.h1, path: `/genres/${meta.slug}` },
  ]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <AnimationObserver />
      <Header />

      <main style={{ flex: 1 }}>
        <section style={{ padding: '32px 0 8px' }}>
          <div className="app-container">
            <Link
              href="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--play-green)',
                fontWeight: 700,
                textDecoration: 'none',
                fontSize: '0.88rem',
                marginBottom: '14px',
              }}
            >
              <ArrowLeft size={15} />
              <span>Back to Store</span>
            </Link>

            <div
              style={{
                padding: '26px',
                borderRadius: '20px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-card)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <h1
                className="font-display"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)', fontWeight: 800 }}
              >
                {meta.h1}
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', marginTop: '6px' }}>
                {meta.description}
              </p>
            </div>
          </div>
        </section>

        <GameVault
          initialGames={games}
          lockedGenre={meta.genre}
          hideTopCharts
        />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
