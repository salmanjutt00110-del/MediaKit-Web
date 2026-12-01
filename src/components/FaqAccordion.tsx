'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './SectionShared.module.css';

const FAQ_ITEMS = [
  {
    q: 'How do I download a game from MediaKit Gaming?',
    a: 'Open any game card inside the Game Vault to inspect its screenshots, version, and hardware requirements, then hit Download. Direct CDN builds start immediately and mirror links open in a clean tab.',
  },
  {
    q: 'How are new games uploaded to the vault?',
    a: 'Use the Creator Upload Studio (/admin) to upload cover art, gameplay screenshots, direct build archives (up to 5 GB), or external mirrors along with system requirements.',
  },
  {
    q: 'Are downloads free of popup ads and fake links?',
    a: 'Yes. Every download button connects straight to the verified build or listed mirror without countdown traps or adware redirects.',
  },
  {
    q: 'Which platforms are supported?',
    a: 'The vault supports PC Windows, Android APK, macOS, Linux, Browser/WebGL, and custom Mods.',
  },
  {
    q: 'Can I request a specific game title?',
    a: 'Yes — submit the game title and platform in the Request Terminal beside this FAQ and it routes straight to the Studio Inbox.',
  },
];

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className={styles.faqList}>
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
          >
            <button
              type="button"
              className={styles.faqTrigger}
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
            >
              <span>{item.q}</span>
              <ChevronDown
                size={18}
                style={{
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                  flexShrink: 0,
                }}
              />
            </button>
            {isOpen && <div className={styles.faqAnswer}>{item.a}</div>}
          </div>
        );
      })}
    </div>
  );
}
