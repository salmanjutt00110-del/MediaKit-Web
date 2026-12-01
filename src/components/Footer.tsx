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
                gap: '12px',
                textDecoration: 'none',
                marginBottom: '14px',
              }}
            >
              <Image
                src="/logo.png"
                alt="MediaKit Gaming Logo"
                width={52}
                height={40}
                style={{ objectFit: 'contain' }}
              />
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '1.15rem',
                    color: 'var(--text-primary)',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  MediaKit <span style={{ color: 'var(--brand-red)' }}>Gaming</span>
                </div>
                <div
                  style={{
                    fontSize: '0.72rem',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}
                >
                  Next-Gen Game Vault
                </div>
              </div>
            </Link>
            <p className={styles.cardDesc} style={{ maxWidth: '340px' }}>
              A 3D-powered gaming distribution portal for verified PC, Android, macOS, Linux, Web, and Mod releases with direct high-speed downloads.
            </p>
          </div>

          <div>
            <h4 className={styles.footerTitle}>Explore Vault</h4>
            <ul className={styles.footerLinks}>
              <li>
                <Link href="/#vault" className={styles.footerLink}>
                  Browse All Games
                </Link>
              </li>
              <li>
                <Link href="/#platforms" className={styles.footerLink}>
                  Supported Platforms
                </Link>
              </li>
              <li>
                <Link href="/#architecture" className={styles.footerLink}>
                  Delivery Engine
                </Link>
              </li>
              <li>
                <Link href="/admin" className={styles.footerLink}>
                  Creator Upload Studio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={styles.footerTitle}>Support</h4>
            <ul className={styles.footerLinks}>
              <li>
                <Link href="/about" className={styles.footerLink}>
                  About MediaKit Gaming
                </Link>
              </li>
              <li>
                <Link href="/faq" className={styles.footerLink}>
                  FAQ &amp; Help
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.footerLink}>
                  Request a Game
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={styles.footerTitle}>Legal</h4>
            <ul className={styles.footerLinks}>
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
          <span>
            &copy; {new Date().getFullYear()} MediaKit Gaming. All rights reserved.
          </span>
          <span>Powered by MediaKit Gaming 3D Vault</span>
        </div>
      </div>
    </footer>
  );
}
