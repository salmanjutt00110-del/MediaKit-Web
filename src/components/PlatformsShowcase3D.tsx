'use client';

import React from 'react';
import { ArrowRight, Laptop, Monitor, Smartphone, Wrench } from 'lucide-react';
import type { GamePlatform } from '@/lib/types';
import Tilt3DCard from './Tilt3DCard';
import styles from './SectionShared.module.css';

const PLATFORM_TILES: Array<{
  platform: GamePlatform;
  tag: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  red?: boolean;
}> = [
  {
    platform: 'PC',
    tag: 'WIN x64 / DX12',
    title: 'PC Windows',
    desc: 'Full installers, compressed archives & portable PC builds.',
    icon: <Monitor size={20} />,
  },
  {
    platform: 'Android',
    tag: 'APK / OBB',
    title: 'Android Mobile',
    desc: 'Direct signed Android APKs and data packages.',
    icon: <Smartphone size={20} />,
    red: true,
  },
  {
    platform: 'macOS',
    tag: 'ARM64 / LINUX',
    title: 'macOS & Linux',
    desc: 'Apple Silicon DMG bundles and native Linux releases.',
    icon: <Laptop size={20} />,
  },
  {
    platform: 'Mods',
    tag: 'HTML5 / MODS',
    title: 'WebGL & Mods',
    desc: 'Browser games, texture packs, and community add-ons.',
    icon: <Wrench size={20} />,
    red: true,
  },
];

export default function PlatformsShowcase3D() {
  const selectPlatform = (platform: GamePlatform) => {
    window.dispatchEvent(
      new CustomEvent('mediakit:filter-platform', { detail: { platform } })
    );
    document.getElementById('vault')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="platforms" className={`${styles.sectionBlock} reveal-3d`}>
      <div className="app-container">
        <div className={styles.splitHeader}>
          <div>
            <div className={styles.eyebrow}>{'// HARDWARE TARGETS'}</div>
            <h2 className={styles.heading}>Platform Hubs</h2>
          </div>
          <p className={styles.subheading}>
            Jump straight to builds compiled for your hardware.
          </p>
        </div>

        <div className={styles.platformDockGrid}>
          {PLATFORM_TILES.map((tile) => (
            <Tilt3DCard key={tile.platform} intensity={7}>
              <button
                type="button"
                onClick={() => selectPlatform(tile.platform)}
                className={`${styles.platformTile} ${
                  tile.red ? styles.platformTileRed : ''
                }`}
              >
                <div className={styles.tileHeader}>
                  <div
                    className={`${styles.tileIcon} ${
                      tile.red ? styles.tileIconRed : ''
                    }`}
                  >
                    {tile.icon}
                  </div>
                  <span className={styles.tileTag}>{tile.tag}</span>
                </div>
                <div className={styles.tileTitle}>{tile.title}</div>
                <p className={styles.tileDesc}>{tile.desc}</p>
                <div
                  className="font-mono"
                  style={{
                    marginTop: 'auto',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    color: tile.red ? '#ff5c77' : '#38bdf8',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>FILTER {tile.platform.toUpperCase()}</span>
                  <ArrowRight size={14} />
                </div>
              </button>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
