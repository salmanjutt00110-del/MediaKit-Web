import React from 'react';
import { DownloadCloud, FolderCheck, Layers, SearchCheck } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';
import styles from './SectionShared.module.css';

const STEPS = [
  {
    num: '01',
    title: 'Explore & Inspect Specs',
    desc: 'Browse the Game Vault, preview screenshots in full resolution, and review exact OS, CPU, RAM, and storage specs before downloading.',
    icon: <SearchCheck size={24} />,
  },
  {
    num: '02',
    title: 'Direct High-Speed Download',
    desc: 'Click Download for instant direct CDN delivery via Vercel Blob or choose an official verified mirror link with zero popup spam.',
    icon: <DownloadCloud size={24} />,
    red: true,
  },
  {
    num: '03',
    title: 'Extract, Install & Play',
    desc: 'Launch the installer or APK directly on your device with clear version tracking and dedicated support if you ever need assistance.',
    icon: <FolderCheck size={24} />,
  },
];

export default function HowItWorks3D() {
  return (
    <section id="how-it-works" className={`${styles.sectionBlock} reveal-3d`}>
      <div className="app-container">
        <div className={styles.centerHeader}>
          <div className={`${styles.badge} ${styles.badgeRed}`}>
            <Layers size={14} />
            <span>Seamless 3-Step Pipeline</span>
          </div>
          <h2 className={styles.heading}>
            From Vault to <span className="gradient-text-gaming">Gameplay</span>
          </h2>
          <p className={styles.subheading}>
            Clean, fast, and transparent delivery engineered for gamers — zero deceptive redirects or broken mirrors.
          </p>
        </div>

        <div className={styles.grid3}>
          {STEPS.map((step) => (
            <Tilt3DCard
              key={step.num}
              intensity={8}
              className={`${styles.card3d} ${step.red ? styles.card3dRed : ''}`}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span className={styles.stepNum}>{step.num}</span>
                <div
                  className={`${styles.iconCube} ${step.red ? styles.iconCubeRed : ''}`}
                >
                  {step.icon}
                </div>
              </div>
              <h3 className={styles.cardTitle}>{step.title}</h3>
              <p className={styles.cardDesc}>{step.desc}</p>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
