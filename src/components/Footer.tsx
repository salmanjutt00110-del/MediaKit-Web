import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './SectionShared.module.css';

export default function Footer() {
  return (
    <footer className={styles.footerWrapper} role="contentinfo">
      <div className="app-container">
        <div className={styles.footerGrid}>
          <div>
            <Link
              href="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                textDecoration: 'none',
                marginBottom: '12px',
              }}
            >
              <Image
                src="/logo.png"
                alt="MediaKit Gaming Logo"
                width={48}
                height={38}
                style={{ objectFit: 'contain' }}
              />
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '1.1rem',
                    color: 'var(--text-primary)',
                  }}
                >
                  MediaKit <span style={{ color: 'var(--brand-red)' }}>Gaming</span>
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Play Store for Games &amp; APKs
                </div>
              </div>
            </Link>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, maxWidth: '340px' }}>
              Curated game storefront for PC Windows, Android APKs, macOS, Linux, WebGL, and Mods with verified system requirements and direct fast downloads.
            </p>
          </div>

          <div>
            <h4 className={styles.footerTitle}>Platforms</h4>
            <ul className={styles.footerLinks}>
              <li>
                <Link href="/platforms/pc-games" className={styles.footerLink}>
                  PC Windows Games
                </Link>
              </li>
              <li>
                <Link href="/platforms/android-apk-games" className={styles.footerLink}>
                  Android APK Games
                </Link>
              </li>
              <li>
                <Link href="/platforms/macos-games" className={styles.footerLink}>
                  macOS Games
                </Link>
              </li>
              <li>
                <Link href="/platforms/game-mods" className={styles.footerLink}>
                  Game Mods &amp; Packs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={styles.footerTitle}>Store</h4>
            <ul className={styles.footerLinks}>
              <li>
                <Link href="/#store-catalog" className={styles.footerLink}>
                  All Games
                </Link>
              </li>
              <li>
                <Link href="/#top-charts" className={styles.footerLink}>
                  Top Charts
                </Link>
              </li>
              <li>
                <Link href="/#categories" className={styles.footerLink}>
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/admin" className={styles.footerLink}>
                  Creator Studio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={styles.footerTitle}>Support &amp; Legal</h4>
            <ul className={styles.footerLinks}>
              <li>
                <Link href="/about" className={styles.footerLink}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/faq" className={styles.footerLink}>
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.footerLink}>
                  Request Game
                </Link>
              </li>
              <li>
                <Link href="/privacy" className={styles.footerLink}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className={styles.footerLink}>
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>&copy; {new Date().getFullYear()} MediaKit Gaming. All rights reserved.</span>
          <span>Play Safe Verified · Direct Edge CDN</span>
        </div>
      </div>
    </footer>
  );
}
