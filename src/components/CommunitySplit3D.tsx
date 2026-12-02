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
            <h2 className={styles.heading} style={{ marginBottom: '14px' }}>
              Frequently Asked Questions
            </h2>
            <FaqAccordion />
          </div>

          <div>
            <h2 className={styles.heading} style={{ marginBottom: '14px' }}>
              Request a Game or APK
            </h2>
            <GameRequestForm />
          </div>
        </div>
      </div>
    </section>
  );
}
