'use client';

import React, { useState } from 'react';
import { CheckCircle2, Gamepad2, Headphones, Loader2, Send, ShieldCheck } from 'lucide-react';
import { GAME_PLATFORMS } from '@/lib/types';
import Tilt3DCard from './Tilt3DCard';
import styles from './SectionShared.module.css';

export default function ContactSection3D() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    platform: 'PC',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not submit request.');
      } else {
        setSubmitted(true);
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className={`${styles.sectionBlock} reveal-3d`}>
      <div className="app-container">
        <div className={styles.centerHeader}>
          <div className={`${styles.badge} ${styles.badgeRed}`}>
            <Headphones size={14} />
            <span>Game Requests &amp; Support</span>
          </div>
          <h2 className={styles.heading}>
            Request a Game or <span className="gradient-text-gaming">Get Support</span>
          </h2>
          <p className={styles.subheading}>
            Want a specific title added to the vault or need help with a build? Drop a message directly to the MediaKit Gaming team.
          </p>
        </div>

        <div className={styles.contactGrid}>
          <Tilt3DCard intensity={6} className={styles.card3d}>
            <div className={styles.iconCube}>
              <Gamepad2 size={26} />
            </div>
            <h3 className={styles.cardTitle}>Community Game Queue</h3>
            <p className={styles.cardDesc}>
              Requests submitted here appear directly inside the Creator Studio inbox so we can prioritize upcoming uploads for PC, Android, macOS, and Linux.
            </p>
            <div
              style={{
                marginTop: 'auto',
                padding: '16px',
                borderRadius: '12px',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-light)',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                <ShieldCheck size={17} color="#00d4ff" />
                <span>Broken link reports handled promptly</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                <Gamepad2 size={17} color="#ff5c77" />
                <span>Include game title + preferred platform</span>
              </div>
            </div>
          </Tilt3DCard>

          <div className={styles.card3d}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '28px 12px', margin: 'auto 0' }}>
                <CheckCircle2 size={44} color="#00d4ff" style={{ margin: '0 auto 14px' }} />
                <h3 className={styles.cardTitle} style={{ marginBottom: '8px' }}>
                  Request Received!
                </h3>
                <p className={styles.cardDesc} style={{ marginBottom: '20px' }}>
                  Thanks, <strong>{form.name}</strong>. Your game request or support message has been logged for the MediaKit Gaming team.
                </p>
                <button
                  type="button"
                  className="btn-gaming-ghost"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', platform: 'PC', subject: '', message: '' });
                  }}
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                <div className={styles.formRowSplit}>
                  <div className={styles.formGroup}>
                    <label htmlFor="req-name" className={styles.formLabel}>
                      Your Name
                    </label>
                    <input
                      id="req-name"
                      type="text"
                      required
                      placeholder="Alex Mercer"
                      className={styles.inputField}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="req-email" className={styles.formLabel}>
                      Email
                    </label>
                    <input
                      id="req-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className={styles.inputField}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className={styles.formRowPlatform}>
                  <div className={styles.formGroup}>
                    <label htmlFor="req-subject" className={styles.formLabel}>
                      Game Title / Subject
                    </label>
                    <input
                      id="req-subject"
                      type="text"
                      required
                      placeholder="e.g. Request a game or report link"
                      className={styles.inputField}
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="req-platform" className={styles.formLabel}>
                      Platform
                    </label>
                    <select
                      id="req-platform"
                      className={styles.inputField}
                      value={form.platform}
                      onChange={(e) => setForm({ ...form, platform: e.target.value })}
                    >
                      {GAME_PLATFORMS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="req-message" className={styles.formLabel}>
                    Details
                  </label>
                  <textarea
                    id="req-message"
                    required
                    rows={4}
                    placeholder="Share version details, edition, or any question..."
                    className={styles.textareaField}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                {error && (
                  <p style={{ color: '#ff5c77', fontSize: '0.88rem', fontWeight: 600 }}>
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gaming-primary"
                  style={{ alignSelf: 'flex-start' }}
                >
                  {submitting ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Send size={16} />
                  )}
                  <span>{submitting ? 'Sending...' : 'Submit Request'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
