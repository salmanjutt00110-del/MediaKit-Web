import React from 'react';
import Link from 'next/link';
import { ChevronRight, Globe, Laptop, Monitor, Smartphone, Wrench } from 'lucide-react';
import { GENRE_SEO_MAP, PLATFORM_SEO_MAP } from '@/lib/seo';
import Tilt3DCard from './Tilt3DCard';
import styles from './SectionShared.module.css';

const PLATFORM_ICONS: Record<string, React.ReactNode> = {
  PC: <Monitor size={20} />,
  Android: <Smartphone size={20} />,
  macOS: <Laptop size={20} />,
  Linux: <Laptop size={20} />,
  Web: <Globe size={20} />,
  Mods: <Wrench size={20} />,
};

export default function PlatformsShowcase3D() {
  return (
    <section id="categories" className={`${styles.sectionBlock} reveal-3d`}>
      <div className="app-container">
        <div className={styles.shelfHeader}>
          <div>
            <h2 className={styles.heading}>Browse by Category</h2>
            <p className={styles.subheading}>
              Dedicated Play Store hubs by genre and device platform.
            </p>
          </div>
        </div>

        <div className={styles.categoryGrid}>
          {GENRE_SEO_MAP.map((g) => (
            <Link key={g.slug} href={`/genres/${g.slug}`} className={styles.categoryTile}>
              <span>{g.genre}</span>
              <ChevronRight size={16} color="var(--text-muted)" />
            </Link>
          ))}
        </div>

        <div id="platforms" className={styles.platformDockGrid}>
          {PLATFORM_SEO_MAP.map((p) => (
            <Tilt3DCard key={p.slug} intensity={5}>
              <Link href={`/platforms/${p.slug}`} className={styles.platformTile}>
                <div className={styles.tileIcon}>{PLATFORM_ICONS[p.platform]}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{p.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Explore {p.platform} releases →
                  </div>
                </div>
              </Link>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
