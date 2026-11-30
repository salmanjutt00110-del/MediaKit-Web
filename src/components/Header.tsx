'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, Moon, Sun, UploadCloud, X } from 'lucide-react';
import styles from './Header.module.css';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Game Vault', href: '/#vault' },
  { label: 'Platforms', href: '/#platforms' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

function subscribeTheme(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('mediakit-theme-change', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('mediakit-theme-change', callback);
  };
}

function getClientThemeSnapshot(): 'dark' | 'light' {
  const saved = localStorage.getItem('mediakit-gaming-theme');
  return saved === 'light' ? 'light' : 'dark';
}

function getServerThemeSnapshot(): 'dark' | 'light' {
  return 'dark';
}

export default function Header() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getClientThemeSnapshot,
    getServerThemeSnapshot
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('mediakit-gaming-theme', next);
    window.dispatchEvent(new Event('mediakit-theme-change'));
  };

  return (
    <header className={styles.headerWrapper}>
      <div className={`app-container ${styles.headerContainer}`}>
        <Link href="/" className={styles.brandWrapper} aria-label="MediaKit Gaming Home">
          <div className={styles.brandLogoBox}>
            <Image
              src="/logo.png"
              alt="MediaKit Gaming Logo"
              width={56}
              height={44}
              className={styles.brandLogo}
              priority
            />
          </div>
          <div className={styles.brandTextGroup}>
            <span className={styles.brandName}>
              MediaKit <span className={styles.brandNameRed}>Gaming</span>
            </span>
            <span className={styles.brandTagline}>3D Game Vault</span>
          </div>
        </Link>

        <nav className={styles.navCenter} aria-label="Primary Navigation">
          <ul className={styles.navLinks}>
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.navLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actionsRight}>
          <button
            type="button"
            onClick={toggleTheme}
            className={styles.iconBtn}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link href="/admin" className={styles.studioBtn} title="Creator Upload Studio">
            <UploadCloud size={16} />
            <span>Upload Game</span>
          </Link>

          <button
            type="button"
            className={styles.mobileMenuBtn}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={styles.mobileDrawer}>
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.mobileLink}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className={styles.mobileLink}
            style={{
              borderColor: 'rgba(0, 162, 255, 0.45)',
              color: 'var(--brand-blue-bright)',
            }}
            onClick={() => setMobileOpen(false)}
          >
            Creator Upload Studio (/admin)
          </Link>
        </div>
      )}
    </header>
  );
}
