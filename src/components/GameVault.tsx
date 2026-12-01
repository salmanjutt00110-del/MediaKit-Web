'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Download, MessageSquarePlus, Search, UploadCloud } from 'lucide-react';
import { GAME_GENRES, GAME_PLATFORMS, type GameItem } from '@/lib/types';
import GameCard3D from './GameCard3D';
import Tilt3DCard from './Tilt3DCard';
import styles from './GameVault.module.css';

interface GameVaultProps {
  initialGames: GameItem[];
}

export default function GameVault({ initialGames }: GameVaultProps) {
  const [downloadOverrides, setDownloadOverrides] = useState<Record<string, number>>({});
  const [platform, setPlatform] = useState<string>('All');
  const [genre, setGenre] = useState<string>('All');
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
      if (custom.detail?.platform) {
        setPlatform(custom.detail.platform);
      }
    };
    window.addEventListener('mediakit:filter-platform', handler);
    return () => window.removeEventListener('mediakit:filter-platform', handler);
  }, []);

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
    <section id="vault" className={`${styles.vaultSection} reveal-3d`}>
      <div className="app-container">
        <div className={styles.vaultTopBar}>
          <div>
            <div className={styles.sectionEyebrow}>{'// CATALOG · DIRECT RELEASES'}</div>
            <h2 className={styles.sectionTitle}>
              Game <span className="gradient-text-gaming">Vault</span>
            </h2>
          </div>

          <Link
            href="/admin"
            className="btn-gaming-ghost"
            style={{ padding: '10px 18px', fontSize: '0.82rem' }}
          >
            <UploadCloud size={15} />
            <span>Add / Manage Titles</span>
          </Link>
        </div>

        <div className={styles.controlsPanel}>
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

            <select
              className={styles.selectInput}
              value={sort}
              onChange={(e) =>
                setSort(e.target.value as 'newest' | 'downloads' | 'title')
              }
              aria-label="Sort games"
            >
              <option value="newest">Sort: Featured &amp; Newest</option>
              <option value="downloads">Sort: Most Downloaded</option>
              <option value="title">Sort: A – Z</option>
            </select>
          </div>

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
        </div>

        {games.length === 0 ? (
          <Tilt3DCard intensity={4} className={styles.emptyVault}>
            <div className={styles.emptyEmblemBox}>
              <Image
                src="/logo.png"
                alt="MediaKit Gaming"
                width={66}
                height={52}
                style={{ objectFit: 'contain' }}
              />
            </div>

            <div style={{ position: 'relative', zIndex: 2 }}>
              <div
                className="font-mono"
                style={{
                  fontSize: '0.72rem',
                  color: '#38bdf8',
                  letterSpacing: '0.12em',
                  marginBottom: '6px',
                  fontWeight: 700,
                }}
              >
                VAULT STANDBY · ZERO DUMMY ENTRIES
              </div>
              <h3 className={styles.emptyTitle}>Awaiting First Release</h3>
              <p className={styles.emptyDesc}>
                The catalog is intentionally clean so every game appears only when curated and uploaded by the owner via Creator Studio.
              </p>
            </div>

            <div className={styles.emptyActions}>
              <Link href="/admin" className="btn-gaming-primary">
                <UploadCloud size={16} />
                <span>Open Studio</span>
              </Link>
              <a href="#requests" className="btn-gaming-ghost">
                <MessageSquarePlus size={16} />
                <span>Request Title</span>
              </a>
            </div>
          </Tilt3DCard>
        ) : filteredGames.length === 0 ? (
          <div className={styles.emptyVault} style={{ gridTemplateColumns: '1fr', textAlign: 'center', justifyItems: 'center' }}>
            <div>
              <h3 className={styles.emptyTitle}>No Matching Titles Found</h3>
              <p className={styles.emptyDesc} style={{ marginBottom: '18px' }}>
                No uploaded titles match your active filters. Reset to view the full vault.
              </p>
              <button
                type="button"
                className="btn-gaming-primary"
                onClick={() => {
                  setPlatform('All');
                  setGenre('All');
                  setQuery('');
                }}
              >
                Reset Filters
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
                    sizes="(max-width: 920px) 100vw, 720px"
                    style={{ objectFit: 'cover' }}
                  />
                </Link>
                <div className={styles.spotlightBody}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <span
                      className="font-mono"
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        background: 'rgba(255, 31, 69, 0.2)',
                        color: '#ff6c85',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                      }}
                    >
                      FEATURED RELEASE
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        background: 'rgba(0, 136, 255, 0.2)',
                        color: '#38bdf8',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                      }}
                    >
                      {featuredSpotlight.platform} · {featuredSpotlight.version}
                    </span>
                  </div>
                  <h3
                    className="font-display"
                    style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.15rem)', fontWeight: 800, lineHeight: 1.1 }}
                  >
                    {featuredSpotlight.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    {featuredSpotlight.tagline}
                  </p>
                  <div
                    className="font-mono"
                    style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}
                  >
                    {featuredSpotlight.genre} · {featuredSpotlight.fileSize} ·{' '}
                    {featuredSpotlight.downloadsCount.toLocaleString()} Downloads
                  </div>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '6px' }}>
                    <Link href={`/games/${featuredSpotlight.slug}`} className="btn-gaming-primary">
                      <Download size={16} />
                      <span>Download &amp; Inspect</span>
                    </Link>
                    <Link href={`/games/${featuredSpotlight.slug}`} className="btn-gaming-ghost">
                      <span>Full Specs</span>
                      <ArrowUpRight size={15} />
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
  );
}
