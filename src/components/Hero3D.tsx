'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Cpu, Download, Gamepad2, ShieldCheck, Smartphone, UploadCloud } from 'lucide-react';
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
      rx: Number((-py * 16).toFixed(2)),
      ry: Number((px * 20).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section id="home" className={`${styles.heroSection} cyber-grid-bg`}>
      <GamingScene3D />

      <div className={`app-container ${styles.heroInner}`}>
        <div className={styles.heroContent}>
          <div className={styles.livePill}>
            <span className={styles.liveDot} />
            <span>Official MediaKit Gaming Vault</span>
          </div>

          <h1 className={styles.heroHeading}>
            Next-Gen{' '}
            <span className="gradient-text-gaming">3D Gaming</span>
            <br />
            Upload &amp; Download Hub
          </h1>

          <p className={styles.heroSub}>
            Explore verified PC, Android, macOS, Linux, and custom indie releases with interactive previews, full system requirement breakdowns, and blazing-fast direct downloads.
          </p>

          <div className={styles.ctaRow}>
            <a href="#vault" className="btn-gaming-primary">
              <Gamepad2 size={18} />
              <span>Explore Game Vault</span>
            </a>
            <Link href="/admin" className="btn-gaming-red">
              <UploadCloud size={18} />
              <span>Upload Game</span>
            </Link>
          </div>

          <div className={styles.telemetryGrid}>
            <div className={styles.telemetryCard}>
              <span className={styles.telemetryValue}>{totalGames}</span>
              <span className={styles.telemetryLabel}>Live Titles</span>
            </div>
            <div className={styles.telemetryCard}>
              <span className={styles.telemetryValue}>{totalDownloads}</span>
              <span className={styles.telemetryLabel}>Total Downloads</span>
            </div>
            <div className={styles.telemetryCard}>
              <span className={styles.telemetryValue}>6 Platforms</span>
              <span className={styles.telemetryLabel}>PC · Mobile · Web</span>
            </div>
          </div>
        </div>

        <div
          className={styles.stageWrapper}
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
        >
          <div
            ref={stageRef}
            className={styles.stageInteractive}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className={styles.ambientGlow} />
            <div className={styles.orbitRingBlue} />
            <div className={styles.orbitRingRed} />
            <div className={styles.holoPedestal} />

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

            <div className={styles.chipTopLeft}>
              <Cpu size={14} color="#00d4ff" />
              <span>PC WINDOWS</span>
            </div>
            <div className={styles.chipTopRight}>
              <Smartphone size={14} color="#ff3b5c" />
              <span>ANDROID APK</span>
            </div>
            <div className={styles.chipBottomLeft}>
              <ShieldCheck size={14} color="#ff3b5c" />
              <span>VERIFIED BUILDS</span>
            </div>
            <div className={styles.chipBottomRight}>
              <Download size={14} color="#00d4ff" />
              <span>FAST CDN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
