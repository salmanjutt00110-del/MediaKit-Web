'use client';

import React, { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, Moon, Search, Sun, UploadCloud, X } from 'lucide-react';
import styles from './Header.module.css';

const NAV_LINKS = [
  { label: 'Discover', href: '/' },
  { label: 'Game Vault', href: '/#vault' },
  { label: 'Platforms', href: '/#platforms' },
  { label: 'Requests', href: '/#requests' },
  { label: 'About', href: '/about' },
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
  const router = useRouter();
  const theme = useSyncExternalStore(
    subscribeTheme,
    getClientThemeSnapshot,
    getServerThemeSnapshot
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const focusVaultSearch = useCallback(() => {
    const vault = document.getElementById('vault');
    if (vault) {
      vault.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        document.getElementById('vault-search-input')?.focus();
      }, 280);
    } else {
      router.push('/#vault');
    }
  }, [router]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        focusVaultSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [focusVaultSearch]);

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
              width={52}
              height={40}
              className={styles.brandLogo}
              priority
            />
          </div>
          <div className={styles.brandTextGroup}>
            <span className={styles.brandName}>
              MediaKit <span className={styles.brandNameRed}>Gaming</span>
            </span>
            <span className={styles.brandTagline}>Storefront &amp; Vault</span>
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
            onClick={focusVaultSearch}
            className={styles.searchShortcutBtn}
            title="Search Game Vault (Ctrl+K)"
          >
            <Search size={14} />
            <span>Search Vault</span>
            <kbd className={styles.kbdTag}>Ctrl K</kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className={styles.iconBtn}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <Link href="/admin" className={styles.studioBtn} title="Creator Studio">
            <span className={styles.studioDot} />
            <UploadCloud size={15} />
            <span>Studio</span>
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
              borderColor: 'rgba(255, 31, 69, 0.45)',
              color: '#ff5c77',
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
