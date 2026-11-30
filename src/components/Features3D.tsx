import React from 'react';
import {
  Activity,
  CloudLightning,
  Cpu,
  HardDriveDownload,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';
import styles from './SectionShared.module.css';

const FEATURES = [
  {
    title: 'Global Edge CDN Delivery',
    desc: 'Direct uploads hosted on Vercel Blob deliver low-latency downloads worldwide with multipart support for massive builds.',
    icon: <CloudLightning size={24} />,
  },
  {
    title: 'Zero Adware & Zero Popups',
    desc: 'Every download button leads straight to the verified package or mirror link — no fake countdowns or malicious redirects.',
    icon: <ShieldCheck size={24} />,
    red: true,
  },
  {
    title: 'Creator Upload Studio',
    desc: 'Dedicated password-protected /admin dashboard to upload covers, screenshots, builds, mirrors, and system specs anytime.',
    icon: <Lock size={24} />,
  },
  {
    title: 'Multi-Mirror Redundancy',
    desc: 'Attach direct file uploads alongside external cloud mirrors (Google Drive, Mega, Direct CDN) for uninterrupted access.',
    icon: <HardDriveDownload size={24} />,
    red: true,
  },
  {
    title: 'Hardware Spec Cards',
    desc: 'Structured OS, processor, RAM, GPU, and storage tables help players verify compatibility before downloading.',
    icon: <Cpu size={24} />,
  },
  {
    title: 'Live Download Telemetry',
    desc: 'Real-time download tracking updates popularity counts automatically on every verified release.',
    icon: <Activity size={24} />,
    red: true,
  },
];

export default function Features3D() {
  return (
    <section id="features" className={`${styles.sectionBlock} reveal-3d`}>
      <div className="app-container">
        <div className={styles.centerHeader}>
          <div className={styles.badge}>
            <Sparkles size={14} />
            <span>Platform Architecture</span>
          </div>
          <h2 className={styles.heading}>
            Why Players Choose <span className="gradient-text-gaming">MediaKit Gaming</span>
          </h2>
          <p className={styles.subheading}>
            Designed from the ground up as a serious 3D gaming distribution portal for creators and communities.
          </p>
        </div>

        <div className={styles.grid3}>
          {FEATURES.map((feat) => (
            <Tilt3DCard
              key={feat.title}
              intensity={8}
              className={`${styles.card3d} ${feat.red ? styles.card3dRed : ''}`}
            >
              <div
                className={`${styles.iconCube} ${feat.red ? styles.iconCubeRed : ''}`}
              >
                {feat.icon}
              </div>
              <h3 className={styles.cardTitle}>{feat.title}</h3>
              <p className={styles.cardDesc}>{feat.desc}</p>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
