import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GameVault from '@/components/GameVault';
import ScrollToTop from '@/components/ScrollToTop';
import AnimationObserver from '@/components/AnimationObserver';
import { listGames } from '@/lib/games-store';
import {
  PLATFORM_SEO_MAP,
  SITE_URL,
  buildBreadcrumbSchema,
  findPlatformSeo,
} from '@/lib/seo';

export const revalidate = 60;

export function generateStaticParams() {
  return PLATFORM_SEO_MAP.map((item) => ({ slug: item.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = findPlatformSeo(slug);
  if (!meta) return { title: 'Platform Not Found' };

  const canonical = `${SITE_URL}/platforms/${meta.slug}`;
  return {
    title: { absolute: meta.title },
    description: meta.description,
    keywords: meta.keywords,
    alternates: { canonical },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonical,
      images: [`${SITE_URL}/og-image.png`],
    },
  };
}

export default async function PlatformHubPage({ params }: Props) {
  const { slug } = await params;
  const meta = findPlatformSeo(slug);
  if (!meta) notFound();

  const games = await listGames({ platform: meta.platform });
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: meta.name, path: `/platforms/${meta.slug}` },
  ]);

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: meta.h1,
    description: meta.description,
    url: `${SITE_URL}/platforms/${meta.slug}`,
    numberOfItems: games.length,
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumb, collectionJsonLd]),
        }}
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
              <span>Back to All Storefront</span>
            </Link>

            <div
              style={{
                padding: '28px',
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
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.98rem',
                  marginTop: '8px',
                  maxWidth: '720px',
                }}
              >
                {meta.intro}
              </p>
              <div
                style={{
                  marginTop: '14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 14px',
                  borderRadius: '10px',
                  background: 'var(--play-green-soft)',
                  color: 'var(--play-green)',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                }}
              >
                <ShieldCheck size={16} />
                <span>Install Tip: {meta.installTip}</span>
              </div>
            </div>
          </div>
        </section>

        <GameVault
          initialGames={games}
          lockedPlatform={meta.platform}
          hideTopCharts
        />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
