'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  Download,
  Gamepad2,
  Globe,
  Laptop,
  Monitor,
  ShieldCheck,
  Smartphone,
  UploadCloud,
  Wrench,
} from 'lucide-react';
import styles from './PlayStoreHero.module.css';

interface PlayStoreHeroProps {
  totalGames: number;
  totalDownloads: number;
}

const DEVICE_CHIPS = [
  { label: 'All Games', href: '/#store-catalog', icon: <Gamepad2 size={15} />, primary: true },
  { label: 'Windows PC', href: '/platforms/pc-games', icon: <Monitor size={15} /> },
  { label: 'Android APK', href: '/platforms/android-apk-games', icon: <Smartphone size={15} /> },
  { label: 'macOS', href: '/platforms/macos-games', icon: <Laptop size={15} /> },
  { label: 'Linux', href: '/platforms/linux-games', icon: <Laptop size={15} /> },
  { label: 'WebGL', href: '/platforms/web-games', icon: <Globe size={15} /> },
  { label: 'Mods & Packs', href: '/platforms/game-mods', icon: <Wrench size={15} /> },
];

export default function PlayStoreHero({
  totalGames,
  totalDownloads,
}: PlayStoreHeroProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 12).toFixed(2)),
      ry: Number((px * 14).toFixed(2)),
    });
  };

  return (
    <section id="home" className={styles.heroSection}>
      <div className="app-container">
        {/* Iconic Google Play Store Device Strip */}
        <nav className={styles.deviceStrip} aria-label="Platform shortcuts">
          {DEVICE_CHIPS.map((chip) => (
            <Link
              key={chip.label}
              href={chip.href}
              className={`${styles.deviceChip} ${
                chip.primary ? styles.deviceChipPrimary : ''
              }`}
            >
              {chip.icon}
              <span>{chip.label}</span>
            </Link>
          ))}
        </nav>

        {/* Widescreen Play Store Promo Feature Banner */}
        <div className={styles.promoBanner}>
          <div className={styles.promoAmbient} />

          <div className={styles.promoContent}>
            <div className={styles.storeBadge}>
              <ShieldCheck size={14} color="#34d399" />
              <span>
                {totalGames > 0
                  ? `Official Store · ${totalGames} ${totalGames === 1 ? 'Title' : 'Titles'} · ${totalDownloads.toLocaleString()} ${totalDownloads === 1 ? 'Download' : 'Downloads'}`
                  : 'MediaKit Gaming · Official Game & APK Store'}
              </span>
            </div>

            <h1 className={styles.promoTitle}>
              Discover &amp; Download Verified Games for PC &amp; Mobile
            </h1>

            <p className={styles.promoDesc}>
              Browse curated Windows PC games, Android APK builds, macOS, Linux, and custom mods — complete with screenshots, system specs, and direct fast downloads.
            </p>

            <div className={styles.promoActions}>
              <a href="#store-catalog" className="btn-play-install">
                <Download size={17} />
                <span>Browse Game Store</span>
              </a>
              <Link
                href="/admin"
                className="btn-gaming-ghost"
                style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  color: '#ffffff',
                  borderColor: 'rgba(255, 255, 255, 0.25)',
                }}
              >
                <UploadCloud size={17} />
                <span>Upload a Game</span>
              </Link>
            </div>

            <div className={styles.trustRow}>
              <span className={styles.trustItem}>
                <CheckCircle2 size={14} color="#34d399" />
                Verified Builds
              </span>
              <span className={styles.trustItem}>
                <CheckCircle2 size={14} color="#34d399" />
                Zero Adware Popups
              </span>
              <span className={styles.trustItem}>
                <CheckCircle2 size={14} color="#34d399" />
                Direct CDN &amp; Mirrors
              </span>
            </div>
          </div>

          <div
            className={styles.emblemStage}
            onMouseMove={handleMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          >
            <div
              ref={cardRef}
              className={styles.emblemGlassCard}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <div className={styles.logoFloat}>
                <Image
                  src="/logo.png"
                  alt="MediaKit Gaming Official Emblem"
                  width={912}
                  height={707}
                  className={styles.logoImg}
                  priority
                />
              </div>
              <div className={styles.stageFooter}>
                <span>MediaKit Play Hub</span>
                <span style={{ color: '#34d399' }}>
                  {totalGames > 0 ? `${totalGames} Published` : 'Ready for Releases'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
