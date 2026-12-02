'use client';

import React, { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Moon, Search, Sun, UploadCloud, X } from 'lucide-react';
import styles from './Header.module.css';

const STORE_TABS = [
  { label: 'Games', href: '/' },
  { label: 'Top Charts', href: '/#top-charts' },
  { label: 'PC Games', href: '/platforms/pc-games' },
  { label: 'Android APK', href: '/platforms/android-apk-games' },
  { label: 'Mods', href: '/platforms/game-mods' },
  { label: 'Categories', href: '/#categories' },
];

function subscribeTheme(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('mediakit-theme-change', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('mediakit-theme-change', callback);
  };
}

function getClientThemeSnapshot(): 'light' | 'dark' {
  const saved = localStorage.getItem('mediakit-gaming-theme');
  return saved === 'dark' ? 'dark' : 'light';
}

function getServerThemeSnapshot(): 'light' | 'dark' {
  return 'light';
}

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const theme = useSyncExternalStore(
    subscribeTheme,
    getClientThemeSnapshot,
    getServerThemeSnapshot
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const focusStoreSearch = useCallback(() => {
    const searchEl = document.getElementById('vault-search-input');
    if (searchEl) {
      document.getElementById('store-catalog')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => searchEl.focus(), 260);
    } else {
      router.push('/#store-catalog');
    }
  }, [router]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        focusStoreSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [focusStoreSearch]);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('mediakit-gaming-theme', next);
    window.dispatchEvent(new Event('mediakit-theme-change'));
  };

  return (
    <header className={styles.headerWrapper}>
      <div className={`app-container ${styles.headerContainer}`}>
        <div className={styles.leftCluster}>
          <Link href="/" className={styles.brandWrapper} aria-label="MediaKit Gaming Store">
            <div className={styles.brandLogoBox}>
              <Image
                src="/logo.png"
                alt="MediaKit Gaming Logo"
                width={48}
                height={38}
                className={styles.brandLogo}
                priority
              />
            </div>
            <div className={styles.brandTextGroup}>
              <span className={styles.brandName}>
                MediaKit <span className={styles.brandNameRed}>Gaming</span>
              </span>
              <span className={styles.brandTagline}>Game Store &amp; Vault</span>
            </div>
          </Link>

          <nav className={styles.navCenter} aria-label="Play Store Navigation">
            <ul className={styles.navLinks}>
              {STORE_TABS.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href.split('#')[0]) && item.href.startsWith('/platforms');
                return (
                  <li key={item.href} className={styles.navItem}>
                    <Link
                      href={item.href}
                      className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className={styles.actionsRight}>
          <button
            type="button"
            onClick={focusStoreSearch}
            className={styles.playSearchPill}
            aria-label="Search games and apps"
          >
            <Search size={16} />
            <span>Search games, APKs &amp; mods...</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className={styles.iconBtn}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          <Link href="/admin" className={styles.studioBtn} title="Creator Upload Studio">
            <UploadCloud size={15} />
            <span>Upload Game</span>
          </Link>

          <button
            type="button"
            className={styles.mobileMenuBtn}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={styles.mobileDrawer}>
          {STORE_TABS.map((item) => (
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
              background: 'var(--play-green-soft)',
              color: 'var(--play-green)',
              borderColor: 'var(--play-green)',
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
