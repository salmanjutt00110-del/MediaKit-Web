'use client';

import React from 'react';
import { ArrowRight, Globe, Laptop, Monitor, Smartphone, Wrench } from 'lucide-react';
import type { GamePlatform } from '@/lib/types';
import Tilt3DCard from './Tilt3DCard';
import styles from './SectionShared.module.css';

const PLATFORM_CARDS: Array<{
  platform: GamePlatform;
  title: string;
  desc: string;
  icon: React.ReactNode;
  red?: boolean;
}> = [
  {
    platform: 'PC',
    title: 'PC Windows Builds',
    desc: 'Full installers, compressed archives, and portable Windows x64 releases with DirectX & GPU spec cards.',
    icon: <Monitor size={26} />,
  },
  {
    platform: 'Android',
    title: 'Android APK & OBB',
    desc: 'Direct mobile builds ready for Android devices with version numbers, size tags, and clean installation steps.',
    icon: <Smartphone size={26} />,
    red: true,
  },
  {
    platform: 'macOS',
    title: 'macOS & Linux Native',
    desc: 'Apple Silicon / Universal DMG packages and native Linux bundles verified for desktop players.',
    icon: <Laptop size={26} />,
  },
  {
    platform: 'Mods',
    title: 'WebGL & Custom Mods',
    desc: 'Lightweight browser builds, community texture packs, expansions, and curated game add-ons.',
    icon: <Wrench size={26} />,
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
        <div className={styles.centerHeader}>
          <div className={styles.badge}>
            <Globe size={14} />
            <span>Multi-Platform Architecture</span>
          </div>
          <h2 className={styles.heading}>
            Built for Every <span className="gradient-text-gaming">Gaming Rig</span>
          </h2>
          <p className={styles.subheading}>
            Choose a platform hub below to filter the live vault instantly and inspect compatible builds.
          </p>
        </div>

        <div className={styles.grid4}>
          {PLATFORM_CARDS.map((card) => (
            <Tilt3DCard
              key={card.platform}
              intensity={9}
              className={`${styles.card3d} ${card.red ? styles.card3dRed : ''}`}
            >
              <div
                className={`${styles.iconCube} ${card.red ? styles.iconCubeRed : ''}`}
              >
                {card.icon}
              </div>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardDesc}>{card.desc}</p>
              <button
                type="button"
                onClick={() => selectPlatform(card.platform)}
                className={styles.cardFootLink}
                style={card.red ? { color: '#ff5c77' } : undefined}
              >
                <span>Filter {card.platform}</span>
                <ArrowRight size={15} />
              </button>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
