'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Download, Loader2 } from 'lucide-react';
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
    <Tilt3DCard intensity={6} className={styles.cardOuter}>
      <Link href={`/games/${game.slug}`} className={styles.coverWrap}>
        <Image
          src={game.coverImage}
          alt={`${game.title} screenshot`}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, 400px"
          className={styles.coverImg}
        />
        <span className={styles.platformPill}>{game.platform}</span>
        {game.featured && <span className={styles.featuredPill}>Editor&apos;s Pick</span>}
      </Link>

      <div className={styles.body}>
        <div className={styles.appHeaderRow}>
          <Link href={`/games/${game.slug}`} className={styles.appIconBox}>
            <Image
              src={game.coverImage}
              alt={`${game.title} icon`}
              fill
              unoptimized
              sizes="64px"
              style={{ objectFit: 'cover' }}
            />
          </Link>

          <div className={styles.appMetaCol}>
            <Link href={`/games/${game.slug}`} className={styles.titleLink}>
              <h3 className={styles.title}>{game.title}</h3>
            </Link>
            <div className={styles.subMeta}>
              {game.developer} · {game.genre}
            </div>
          </div>
        </div>

        <p className={styles.tagline}>{game.tagline}</p>

        <div className={styles.statsBar}>
          <span>{game.version} · {game.fileSize}</span>
          <span>{game.downloadsCount.toLocaleString()} downloads</span>
        </div>

        <div className={styles.actions}>
          <Link href={`/games/${game.slug}`} className={styles.detailsBtn}>
            Details
          </Link>
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className={styles.installBtn}
          >
            {downloading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Download size={14} />
            )}
            <span>{downloading ? 'Starting' : 'Download'}</span>
          </button>
        </div>
      </div>
    </Tilt3DCard>
  );
}
