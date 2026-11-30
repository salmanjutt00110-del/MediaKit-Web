'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Gamepad2, MessageSquarePlus, Search, Sparkles, UploadCloud } from 'lucide-react';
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

  const handleDownloadUpdated = (id: string, nextCount: number) => {
    setDownloadOverrides((prev) => ({ ...prev, [id]: nextCount }));
  };

  return (
    <section id="vault" className={`${styles.vaultSection} reveal-3d`}>
      <div className="app-container">
        <div className={styles.sectionHeader}>
          <div>
            <div className={styles.sectionBadge}>
              <Sparkles size={14} />
              <span>Live Game Vault</span>
            </div>
            <h2 className={styles.sectionTitle}>
              Curated <span className="gradient-text-gaming">Game Releases</span>
            </h2>
            <p className={styles.sectionDesc}>
              Filter by platform, genre, or build name. Every published title includes full system specs, screenshots, and verified download links.
            </p>
          </div>
          <Link href="/admin" className="btn-gaming-ghost">
            <UploadCloud size={17} />
            <span>Creator Upload Studio</span>
          </Link>
        </div>

        <div className={styles.controlsPanel}>
          <div className={styles.topControls}>
            <div className={styles.searchWrap}>
              <Search size={17} className={styles.searchIcon} />
              <input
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
            <div className={styles.emptyIcon3D}>
              <Gamepad2 size={44} />
            </div>
            <h3 className={styles.emptyTitle}>
              Game Vault Initialized — Awaiting First Title
            </h3>
            <p className={styles.emptyDesc}>
              The MediaKit Gaming vault is live and clean with zero placeholder entries. Games are curated and uploaded one by one directly through the Creator Upload Studio.
            </p>
            <div className={styles.emptyActions}>
              <Link href="/admin" className="btn-gaming-primary">
                <UploadCloud size={17} />
                <span>Upload First Game</span>
              </Link>
              <a href="#contact" className="btn-gaming-ghost">
                <MessageSquarePlus size={17} />
                <span>Request a Game</span>
              </a>
            </div>
          </Tilt3DCard>
        ) : filteredGames.length === 0 ? (
          <div className={styles.emptyVault}>
            <h3 className={styles.emptyTitle}>No Matching Titles Found</h3>
            <p className={styles.emptyDesc}>
              No uploaded games match your active search or filter criteria. Reset filters to view all published releases.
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
              Reset Vault Filters
            </button>
          </div>
        ) : (
          <div className={styles.gamesGrid}>
            {filteredGames.map((game) => (
              <GameCard3D
                key={game.id}
                game={game}
                onDownloaded={handleDownloadUpdated}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
