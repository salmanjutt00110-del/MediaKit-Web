'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Download,
  Gamepad2,
  MessageSquarePlus,
  Search,
  Trophy,
  UploadCloud,
} from 'lucide-react';
import { GAME_GENRES, GAME_PLATFORMS, type GameItem } from '@/lib/types';
import GameCard3D from './GameCard3D';
import Tilt3DCard from './Tilt3DCard';
import styles from './GameVault.module.css';

interface GameVaultProps {
  initialGames: GameItem[];
  lockedPlatform?: string;
  lockedGenre?: string;
  hideTopCharts?: boolean;
}

export default function GameVault({
  initialGames,
  lockedPlatform,
  lockedGenre,
  hideTopCharts = false,
}: GameVaultProps) {
  const [downloadOverrides, setDownloadOverrides] = useState<Record<string, number>>({});
  const [platform, setPlatform] = useState<string>(lockedPlatform || 'All');
  const [genre, setGenre] = useState<string>(lockedGenre || 'All');
  const [query, setQuery] = useState<string>('');
  const [sort, setSort] = useState<'newest' | 'downloads' | 'title'>('newest');

  const games = useMemo(
    () =>
      initialGames.map((g) =>
        downloadOverrides[g.id] !== undefined
          ? { ...g, downloadsCount: downloadOverrides[g.id] }
          : g
      ),
    [initialGames, downloadOverrides]
  );

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ platform?: string }>;
      if (custom.detail?.platform && !lockedPlatform) {
        setPlatform(custom.detail.platform);
      }
    };
    window.addEventListener('mediakit:filter-platform', handler);
    return () => window.removeEventListener('mediakit:filter-platform', handler);
  }, [lockedPlatform]);

  const filteredGames = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return games
      .filter((g) => (platform === 'All' ? true : g.platform === platform))
      .filter((g) => (genre === 'All' ? true : g.genre === genre))
      .filter((g) => {
        if (!qLower) return true;
        return (
          g.title.toLowerCase().includes(qLower) ||
          g.tagline.toLowerCase().includes(qLower) ||
          g.developer.toLowerCase().includes(qLower) ||
          g.genre.toLowerCase().includes(qLower) ||
          g.tags.some((t) => t.toLowerCase().includes(qLower))
        );
      })
      .sort((a, b) => {
        if (sort === 'downloads') return b.downloadsCount - a.downloadsCount;
        if (sort === 'title') return a.title.localeCompare(b.title);
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [games, platform, genre, query, sort]);

  const topChartGames = useMemo(
    () =>
      [...games]
        .sort((a, b) => b.downloadsCount - a.downloadsCount)
        .slice(0, 9),
    [games]
  );

  const featuredSpotlight =
    platform === 'All' && genre === 'All' && !query.trim() && filteredGames.length > 0
      ? filteredGames.find((g) => g.featured) || filteredGames[0]
      : null;

  const gridGames = featuredSpotlight
    ? filteredGames.filter((g) => g.id !== featuredSpotlight.id)
    : filteredGames;

  const handleDownloadUpdated = (id: string, nextCount: number) => {
    setDownloadOverrides((prev) => ({ ...prev, [id]: nextCount }));
  };

  return (
    <>
      <section id="store-catalog" className={`${styles.catalogSection} reveal-3d`}>
        <div className="app-container">
          <div className={styles.shelfHeader}>
            <div>
              <h2 className={styles.shelfTitle}>
                <span>Games &amp; Releases</span>
              </h2>
              <p className={styles.shelfSub}>
                Explore verified packages, preview screenshots, and inspect system specs before downloading.
              </p>
            </div>
            <Link href="/admin" className="btn-gaming-ghost" style={{ padding: '8px 16px', fontSize: '0.84rem' }}>
              <UploadCloud size={15} />
              <span>Upload Game</span>
            </Link>
          </div>

          <div className={styles.controlsBar}>
            <div className={styles.topControls}>
              <div className={styles.searchWrap}>
                <Search size={16} className={styles.searchIcon} />
                <input
                  id="vault-search-input"
                  type="search"
                  className={styles.searchInput}
                  placeholder="Search games by title, developer, tag, or genre..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search games"
                />
              </div>

              {!lockedGenre && (
                <select
                  className={styles.selectInput}
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  aria-label="Filter by genre"
                >
                  <option value="All">All Genres</option>
                  {GAME_GENRES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              )}

              <select
                className={styles.selectInput}
                value={sort}
                onChange={(e) =>
                  setSort(e.target.value as 'newest' | 'downloads' | 'title')
                }
                aria-label="Sort games"
              >
                <option value="newest">Recommended</option>
                <option value="downloads">Top Downloaded</option>
                <option value="title">A – Z</option>
              </select>
            </div>

            {!lockedPlatform && (
              <div className={styles.platformTabs} role="tablist" aria-label="Platform filter">
                {['All', ...GAME_PLATFORMS].map((p) => (
                  <button
                    key={p}
                    type="button"
                    role="tab"
                    aria-selected={platform === p}
                    className={`${styles.platformTab} ${
                      platform === p ? styles.platformTabActive : ''
                    }`}
                    onClick={() => setPlatform(p)}
                  >
                    {p === 'All' ? 'All Platforms' : p}
                  </button>
                ))}
              </div>
            )}
          </div>

          {games.length === 0 ? (
            <div className={styles.emptyStoreCard}>
              <div className={styles.emptyIcon}>
                <Gamepad2 size={36} />
              </div>
              <div>
                <h3
                  className="font-display"
                  style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '4px' }}
                >
                  Store Catalog Ready — Waiting For Your First Game
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  No placeholder or fake games are listed. Add your first PC, Android APK, macOS, Linux, or Mod release in Creator Studio to publish it here.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <Link href="/admin" className="btn-play-install">
                  <UploadCloud size={16} />
                  <span>Upload First Game</span>
                </Link>
                <a href="#requests" className="btn-gaming-ghost">
                  <MessageSquarePlus size={16} />
                  <span>Request Title</span>
                </a>
              </div>
            </div>
          ) : filteredGames.length === 0 ? (
            <div className={styles.emptyStoreCard} style={{ gridTemplateColumns: '1fr', textAlign: 'center', justifyItems: 'center' }}>
              <div>
                <h3 className="font-display" style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '6px' }}>
                  No Games Match Your Filter
                </h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.92rem' }}>
                  Try clearing your search or switching back to All Platforms.
                </p>
                <button
                  type="button"
                  className="btn-play-install"
                  onClick={() => {
                    if (!lockedPlatform) setPlatform('All');
                    if (!lockedGenre) setGenre('All');
                    setQuery('');
                  }}
                >
                  Show All Games
                </button>
              </div>
            </div>
          ) : (
            <>
              {featuredSpotlight && (
                <Tilt3DCard intensity={4} className={styles.spotlightBanner}>
                  <Link href={`/games/${featuredSpotlight.slug}`} className={styles.spotlightMedia}>
                    <Image
                      src={featuredSpotlight.coverImage}
                      alt={featuredSpotlight.title}
                      fill
                      unoptimized
                      sizes="(max-width: 980px) 100vw, 720px"
                      style={{ objectFit: 'cover' }}
                    />
                  </Link>
                  <div className={styles.spotlightBody}>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: 'var(--play-green-soft)',
                          color: 'var(--play-green)',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                        }}
                      >
                        Editor&apos;s Pick
                      </span>
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: 'var(--bg-subtle)',
                          color: 'var(--text-secondary)',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                        }}
                      >
                        {featuredSpotlight.platform} · {featuredSpotlight.version}
                      </span>
                    </div>
                    <h3
                      className="font-display"
                      style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.95rem)', fontWeight: 800 }}
                    >
                      {featuredSpotlight.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                      {featuredSpotlight.tagline}
                    </p>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {featuredSpotlight.developer} · {featuredSpotlight.fileSize} ·{' '}
                      {featuredSpotlight.downloadsCount.toLocaleString()} downloads
                    </div>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '4px' }}>
                      <Link href={`/games/${featuredSpotlight.slug}`} className="btn-play-install">
                        <Download size={16} />
                        <span>Download</span>
                      </Link>
                      <Link href={`/games/${featuredSpotlight.slug}`} className="btn-gaming-ghost">
                        <span>View Listing</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </Tilt3DCard>
              )}

              {gridGames.length > 0 && (
                <div className={styles.gamesGrid}>
                  {gridGames.map((game) => (
                    <GameCard3D
                      key={game.id}
                      game={game}
                      onDownloaded={handleDownloadUpdated}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {!hideTopCharts && (
        <section id="top-charts" className={`${styles.topChartsSection} reveal-3d`}>
          <div className="app-container">
            <div className={styles.shelfHeader}>
              <div>
                <h2 className={styles.shelfTitle}>
                  <Trophy size={22} color="var(--play-green)" />
                  <span>Top Charts</span>
                </h2>
                <p className={styles.shelfSub}>
                  Most downloaded releases across PC, Android APK, macOS, and Mods.
                </p>
              </div>
              <a href="#store-catalog" style={{ color: 'var(--play-green)', fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none' }}>
                Explore full catalog →
              </a>
            </div>

            {topChartGames.length > 0 ? (
              <div className={styles.chartsGrid}>
                {topChartGames.map((game, idx) => (
                  <Link
                    key={game.id}
                    href={`/games/${game.slug}`}
                    className={styles.chartItemCard}
                  >
                    <span className={styles.chartRank}>{idx + 1}</span>
                    <div className={styles.chartIcon}>
                      <Image
                        src={game.coverImage}
                        alt={game.title}
                        fill
                        unoptimized
                        sizes="56px"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <div className={styles.chartMeta}>
                      <div className={styles.chartTitle}>{game.title}</div>
                      <div className={styles.chartSub}>
                        {game.platform} · {game.genre} · {game.fileSize}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--play-green)', fontWeight: 700, marginTop: '2px' }}>
                        {game.downloadsCount.toLocaleString()} downloads
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className={styles.chartsGrid}>
                {[1, 2, 3].map((slot) => (
                  <Link key={slot} href="/admin" className={styles.chartItemCard}>
                    <span className={styles.chartRank}>{slot}</span>
                    <div className={styles.chartIcon} style={{ color: 'var(--play-green)' }}>
                      <Gamepad2 size={24} />
                    </div>
                    <div className={styles.chartMeta}>
                      <div className={styles.chartTitle}>Top Chart Slot #{slot} Open</div>
                      <div className={styles.chartSub}>
                        Upload a release in Creator Studio to rank here
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
