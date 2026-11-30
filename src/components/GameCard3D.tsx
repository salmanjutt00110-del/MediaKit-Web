'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Download, HardDrive, Loader2 } from 'lucide-react';
import type { GameItem } from '@/lib/types';
import Tilt3DCard from './Tilt3DCard';
import styles from './GameCard3D.module.css';

interface GameCard3DProps {
  game: GameItem;
  onDownloaded?: (id: string, nextCount: number) => void;
}

export default function GameCard3D({ game, onDownloaded }: GameCard3DProps) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const res = await fetch(`/api/games/${encodeURIComponent(game.id)}/download`, {
        method: 'POST',
      });
      if (res.ok) {
        const data = (await res.json()) as {
          downloadsCount: number;
          downloadUrl: string;
        };
        onDownloaded?.(game.id, data.downloadsCount);
        window.open(data.downloadUrl, '_blank', 'noopener,noreferrer');
      } else {
        window.open(game.downloadUrl, '_blank', 'noopener,noreferrer');
      }
    } catch {
      window.open(game.downloadUrl, '_blank', 'noopener,noreferrer');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Tilt3DCard intensity={7} className={styles.cardOuter}>
      <Link href={`/games/${game.slug}`} className={styles.coverWrap}>
        <Image
          src={game.coverImage}
          alt={`${game.title} cover art`}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, 400px"
          className={styles.coverImg}
        />
        <div className={styles.coverOverlay} />
        <div className={styles.topBadges}>
          <span className={styles.platformBadge}>{game.platform}</span>
          {game.featured && <span className={styles.featuredBadge}>Featured</span>}
        </div>
        <div className={styles.bottomMetaOverlay}>
          <span>{game.version}</span>
          <span>{game.downloadsCount.toLocaleString()} Downloads</span>
        </div>
      </Link>

      <div className={styles.body}>
        <div className={styles.genreRow}>
          <span>{game.genre}</span>
          <span>{game.releaseYear}</span>
        </div>

        <Link href={`/games/${game.slug}`} className={styles.titleLink}>
          <h3 className={styles.title}>{game.title}</h3>
        </Link>

        <p className={styles.tagline}>{game.tagline}</p>

        <div className={styles.specsLine}>
          <span>{game.developer}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <HardDrive size={13} />
            {game.fileSize}
          </span>
        </div>

        <div className={styles.actions}>
          <Link href={`/games/${game.slug}`} className={styles.detailsBtn}>
            <span>Inspect Specs</span>
            <ArrowUpRight size={15} />
          </Link>
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className={styles.downloadBtn}
          >
            {downloading ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Download size={15} />
            )}
            <span>{downloading ? 'Starting' : 'Download'}</span>
          </button>
        </div>
      </div>
    </Tilt3DCard>
  );
}
