import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Rocket, UploadCloud } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';
import styles from './SectionShared.module.css';

const STUDIO_CAPABILITIES = [
  'Direct Game File Upload (up to 5 GB)',
  'External Mirror Links (Drive / Mega / CDN)',
  'Cover Art & Multi-Screenshot Gallery',
  'System Requirements & Version Tags',
  'Instant Edit & Delete Controls',
  'Protected Admin Studio Access',
];

export default function CreatorBanner3D() {
  return (
    <section className={`${styles.sectionBlock} reveal-3d`}>
      <div className="app-container">
        <Tilt3DCard intensity={4} className={styles.banner3d}>
          <div>
            <div className={`${styles.badge} ${styles.badgeRed}`}>
              <Rocket size={14} />
              <span>Creator Upload Studio</span>
            </div>
            <h2 className={styles.heading}>
              Publish Games Live in <span className="gradient-text-gaming">Seconds</span>
            </h2>
            <p className={styles.subheading}>
              Manage the entire MediaKit Gaming catalog from your private Creator Studio. Upload cover art, gameplay screenshots, builds, or external mirror links and push releases straight to the live vault.
            </p>
            <div className={styles.bannerChecklist}>
              {STUDIO_CAPABILITIES.map((item) => (
                <div key={item} className={styles.checkItem}>
                  <CheckCircle2 size={17} color="#00d4ff" style={{ flexShrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.bannerActionPanel}>
            <div className={styles.iconCube}>
              <UploadCloud size={26} />
            </div>
            <h3 className={styles.cardTitle}>Ready to Add a Game?</h3>
            <p className={styles.cardDesc}>
              Open the Creator Studio to upload your next PC, Android, macOS, Linux, or Web release.
            </p>
            <Link href="/admin" className="btn-gaming-primary" style={{ width: '100%' }}>
              <UploadCloud size={17} />
              <span>Open Upload Studio</span>
            </Link>
          </div>
        </Tilt3DCard>
      </div>
    </section>
  );
}
