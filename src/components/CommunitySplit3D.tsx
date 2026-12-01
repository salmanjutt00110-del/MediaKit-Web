import React from 'react';
import FaqAccordion from './FaqAccordion';
import GameRequestForm from './GameRequestForm';
import styles from './SectionShared.module.css';

export default function CommunitySplit3D() {
  return (
    <section id="requests" className={`${styles.sectionBlock} reveal-3d`}>
      <div className="app-container">
        <div className={styles.communitySplit}>
          <div>
            <div className={styles.eyebrow}>{'// KNOWLEDGE BASE'}</div>
            <h2 className={styles.heading} style={{ marginBottom: '18px' }}>
              Quick FAQ
            </h2>
            <FaqAccordion />
          </div>

          <div>
            <div className={`${styles.eyebrow} ${styles.eyebrowRed}`}>
              {'// REQUEST TERMINAL'}
            </div>
            <h2 className={styles.heading} style={{ marginBottom: '18px' }}>
              Request a Title
            </h2>
            <GameRequestForm />
          </div>
        </div>
      </div>
    </section>
  );
}
