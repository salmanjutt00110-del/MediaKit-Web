import React from 'react';
import Link from 'next/link';
import { CloudLightning, Cpu, ShieldCheck, UploadCloud } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';
import styles from './SectionShared.module.css';

export default function VaultBento3D() {
  return (
    <section id="architecture" className={`${styles.sectionBlock} reveal-3d`}>
      <div className="app-container">
        <div className={styles.splitHeader}>
          <div>
            <div className={`${styles.eyebrow} ${styles.eyebrowRed}`}>
              {'// DELIVERY ENGINE'}
            </div>
            <h2 className={styles.heading}>Built For Speed &amp; Clarity</h2>
          </div>
          <p className={styles.subheading}>
            Direct CDN downloads, multi-mirror support, and clear hardware requirement checks on every title.
          </p>
        </div>

        <div className={styles.bentoGrid}>
          <Tilt3DCard intensity={4} className={styles.bentoWide}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <CloudLightning size={20} color="#38bdf8" />
                <h3 className="font-display" style={{ fontSize: '1.25rem', fontWeight: 800, textTransform: 'uppercase' }}>
                  Direct Edge CDN + Mirror Pipeline
                </h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                Uploaded builds stream straight from Vercel Blob edge nodes with multipart support up to 5 GB, alongside optional external mirrors (Drive, Mega, CDN) with zero popup ads.
              </p>
            </div>

            <div className={styles.pipelineRow}>
              <div className={styles.pipelineNode}>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: '#38bdf8', fontWeight: 700 }}>
                  01 // VERIFY
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', marginTop: '4px' }}>
                  Clean Build &amp; Version Tag
                </div>
              </div>
              <div className={styles.pipelineNode}>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: '#ff5c77', fontWeight: 700 }}>
                  02 // DELIVER
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', marginTop: '4px' }}>
                  Direct Blob CDN or Mirror
                </div>
              </div>
              <div className={styles.pipelineNode}>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: '#38bdf8', fontWeight: 700 }}>
                  03 // LAUNCH
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', marginTop: '4px' }}>
                  Extract &amp; Play Offline
                </div>
              </div>
            </div>
          </Tilt3DCard>

          <Tilt3DCard intensity={4} className={styles.bentoSide}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <Cpu size={20} color="#ff5c77" />
                <h3 className="font-display" style={{ fontSize: '1.2rem', fontWeight: 800, textTransform: 'uppercase' }}>
                  Hardware Spec Readouts
                </h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.55 }}>
                Every release card displays exact OS, CPU, RAM, GPU, and storage needs upfront.
              </p>
            </div>

            <div className={styles.specPreviewGrid}>
              <div className={styles.specPreviewCell}>
                <span style={{ color: 'var(--text-muted)' }}>OS:</span> WIN 10/11 · APK
              </div>
              <div className={styles.specPreviewCell}>
                <span style={{ color: 'var(--text-muted)' }}>TRACKING:</span> LIVE COUNT
              </div>
              <div className={styles.specPreviewCell}>
                <span style={{ color: 'var(--text-muted)' }}>GALLERY:</span> 4K LIGHTBOX
              </div>
              <div className={styles.specPreviewCell}>
                <span style={{ color: 'var(--text-muted)' }}>SECURITY:</span> ZERO POPUPS
              </div>
            </div>
          </Tilt3DCard>

          <div className={styles.bentoFull}>
            <div>
              <div
                className="font-mono"
                style={{
                  fontSize: '0.72rem',
                  color: '#ff5c77',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  marginBottom: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <ShieldCheck size={14} />
                CREATOR UPLOAD STUDIO (/ADMIN)
              </div>
              <h3 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 800, textTransform: 'uppercase' }}>
                Publish &amp; Manage Releases Directly From Browser
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '4px' }}>
                Upload cover art, screenshots, game packages, mirrors, and hardware specs anytime with instant Edge cache refresh.
              </p>
            </div>
            <Link href="/admin" className="btn-gaming-primary">
              <UploadCloud size={17} />
              <span>Launch Creator Studio</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
