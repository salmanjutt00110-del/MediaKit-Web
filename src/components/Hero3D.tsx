'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, CloudLightning, Gamepad2, ShieldCheck, UploadCloud } from 'lucide-react';
import GamingScene3D from './GamingScene3D';
import styles from './Hero3D.module.css';

interface Hero3DProps {
  totalGames: number;
  totalDownloads: number;
}

export default function Hero3D({ totalGames, totalDownloads }: Hero3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 12).toFixed(2)),
      ry: Number((px * 14).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section id="home" className={styles.heroSection}>
      <GamingScene3D />
      <div className={styles.heroVignette} />

      <div className={`app-container ${styles.heroInner}`}>
        <div className={styles.heroContent}>
          <div className={styles.eyebrowLine}>
            <span className={styles.liveDot} />
            <span>
              {totalGames > 0
                ? `${totalGames} Verified Titles · ${totalDownloads.toLocaleString()} Downloads`
                : 'MediaKit Gaming · Release Vault Online'}
            </span>
          </div>

          <h1 className={styles.heroHeading}>
            The Next-Gen{' '}
            <span className="gradient-text-gaming">Game Vault</span>
          </h1>

          <p className={styles.heroSub}>
            Curated PC, Android, macOS, Linux, and custom Mod builds delivered cleanly. Inspect hardware specs, preview gameplay galleries, and download straight from edge CDN mirrors.
          </p>

          <div className={styles.ctaRow}>
            <a href="#vault" className="btn-gaming-primary">
              <Gamepad2 size={17} />
              <span>Browse Vault</span>
              <ArrowRight size={16} />
            </a>
            <Link href="/admin" className="btn-gaming-ghost">
              <UploadCloud size={17} />
              <span>Creator Studio</span>
            </Link>
          </div>

          <div className={styles.capabilityStrip}>
            <span className={styles.capItem}>
              <ShieldCheck size={14} color="#38bdf8" />
              Zero Adware
            </span>
            <span className={styles.capItem}>
              <CloudLightning size={14} color="#ff3b5c" />
              Direct Edge CDN
            </span>
            <span className={styles.capItem}>
              <CheckCircle2 size={14} color="#38bdf8" />
              6 Platforms Supported
            </span>
          </div>
        </div>

        <div
          className={styles.stageWrapper}
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
        >
          <div
            ref={stageRef}
            className={styles.collectorCard3D}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className={styles.cardBackdropGlow} />
            <div className={styles.scanLine} />
            <div className={styles.cornerTL} />
            <div className={styles.cornerTR} />
            <div className={styles.cornerBL} />
            <div className={styles.cornerBR} />

            <div className={styles.hudTopBar}>
              <span>MK-GAMING // VAULT 01</span>
              <span>PC · APK · MAC · MODS</span>
            </div>

            <div className={styles.orbitRingBlue} />
            <div className={styles.orbitRingRed} />

            <div className={styles.logoFloatLayer}>
              <Image
                src="/logo.png"
                alt="MediaKit Gaming 3D Shield Emblem"
                width={912}
                height={707}
                className={styles.heroLogoImg}
                priority
              />
            </div>

            <div className={styles.hudBottomBar}>
              <span>CDN: VERCEL BLOB</span>
              <span style={{ color: '#ff5c77' }}>
                {totalGames > 0 ? `${totalGames} TITLES ACTIVE` : 'STANDBY // READY'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
