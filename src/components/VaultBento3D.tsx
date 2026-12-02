import React from 'react';
import Link from 'next/link';
import { CloudLightning, Cpu, ShieldCheck, UploadCloud, Zap } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';
import styles from './SectionShared.module.css';

const SAFETY_PILLARS = [
  {
    title: 'Play Safe Verified',
    desc: 'Every listing clearly states file size, version, and official developer metadata.',
    icon: <ShieldCheck size={22} color="var(--play-green)" />,
  },
  {
    title: 'Fast CDN Delivery',
    desc: 'Hosted on Vercel Blob global edge servers for rapid downloads up to 5 GB.',
    icon: <CloudLightning size={22} color="var(--brand-blue)" />,
  },
  {
    title: 'Compatibility Check',
    desc: 'Full OS, processor, RAM, GPU, and storage tables listed before you download.',
    icon: <Cpu size={22} color="var(--play-green)" />,
  },
  {
    title: 'Zero Adware Popups',
    desc: 'Direct download buttons with zero countdown traps or deceptive redirects.',
    icon: <Zap size={22} color="var(--brand-red)" />,
  },
];

export default function VaultBento3D() {
  return (
    <section id="play-protect" className={`${styles.sectionBlock} reveal-3d`}>
      <div className="app-container">
        <div className={styles.shelfHeader}>
          <div>
            <h2 className={styles.heading}>MediaKit Play Protect &amp; Standards</h2>
            <p className={styles.subheading}>
              Safe, transparent downloads for players — instant publishing for creators.
            </p>
          </div>
        </div>

        <div className={styles.safetyGrid}>
          {SAFETY_PILLARS.map((item) => (
            <Tilt3DCard key={item.title} intensity={5} className={styles.safetyCard}>
              <div>{item.icon}</div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {item.desc}
              </p>
            </Tilt3DCard>
          ))}
        </div>

        <div className={styles.creatorBanner}>
          <div>
            <h3 className="font-display" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
              Publish Your Game or APK to the Store
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '3px' }}>
              Upload cover art, screenshots, game packages, mirrors, and system specs from Creator Studio.
            </p>
          </div>
          <Link href="/admin" className="btn-play-install">
            <UploadCloud size={17} />
            <span>Open Creator Studio</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
