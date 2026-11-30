'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import styles from './SectionShared.module.css';

const FAQ_ITEMS = [
  {
    q: 'How do I download a game from MediaKit Gaming?',
    a: 'Open the Game Vault, select any published title to inspect its screenshots, version, and system requirements, then click Download. Direct hosted builds start immediately and mirror links open in a secure tab.',
  },
  {
    q: 'How are games uploaded and managed on this website?',
    a: 'Site owners can sign into the Creator Upload Studio (/admin) to upload game archives, cover artwork, screenshots, and external cloud mirrors, or edit and delete titles anytime.',
  },
  {
    q: 'Are downloads free and free of hidden ad-redirects?',
    a: 'Yes. MediaKit Gaming provides clean, direct access to every published release with zero deceptive popups or fake download buttons.',
  },
  {
    q: 'Which platforms does MediaKit Gaming support?',
    a: 'The vault supports PC (Windows), Android (APK), macOS, Linux, Browser/WebGL titles, and custom Mods or texture packs.',
  },
  {
    q: 'Can visitors request a specific game to be uploaded?',
    a: 'Yes! Scroll down to the Game Request & Support form below and send us the game title and platform you want added next.',
  },
];

export default function FAQ3D() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className={`${styles.sectionBlock} reveal-3d`}>
      <div className="app-container">
        <div className={styles.centerHeader}>
          <div className={styles.badge}>
            <HelpCircle size={14} />
            <span>Vault Knowledge Base</span>
          </div>
          <h2 className={styles.heading}>
            Frequently Asked <span className="gradient-text-gaming">Questions</span>
          </h2>
          <p className={styles.subheading}>
            Everything players and creators need to know about MediaKit Gaming downloads, uploads, and supported platforms.
          </p>
        </div>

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
                    size={19}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.22s ease',
                      flexShrink: 0,
                    }}
                  />
                </button>
                {isOpen && <div className={styles.faqAnswer}>{item.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
