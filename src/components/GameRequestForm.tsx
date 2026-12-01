'use client';

import React, { useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { GAME_PLATFORMS } from '@/lib/types';
import styles from './SectionShared.module.css';

export default function GameRequestForm() {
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

  if (submitted) {
    return (
      <div className={styles.requestCard} style={{ textAlign: 'center', padding: '40px 24px' }}>
        <CheckCircle2 size={42} color="#38bdf8" style={{ margin: '0 auto 12px' }} />
        <h3 className="font-display" style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '8px' }}>
          Request Logged
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '20px' }}>
          Thanks, <strong>{form.name}</strong>. Your request is now queued in the Creator Studio inbox.
        </p>
        <button
          type="button"
          className="btn-gaming-ghost"
          onClick={() => {
            setSubmitted(false);
            setForm({ name: '', email: '', platform: 'PC', subject: '', message: '' });
          }}
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={styles.requestCard}
      style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
    >
      <div className={styles.formRowSplit}>
        <div className={styles.formGroup}>
          <label htmlFor="req-name" className={styles.formLabel}>
            Name
          </label>
          <input
            id="req-name"
            type="text"
            required
            placeholder="Your name"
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
            Game Title / Topic
          </label>
          <input
            id="req-subject"
            type="text"
            required
            placeholder="Title to add or support question"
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
          rows={3}
          placeholder="Specify version, edition, or details..."
          className={styles.textareaField}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>

      {error && (
        <p style={{ color: '#ff5c77', fontSize: '0.86rem', fontWeight: 600 }}>
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-gaming-primary"
        style={{ alignSelf: 'flex-start' }}
      >
        {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        <span>{submitting ? 'Sending...' : 'Send Request'}</span>
      </button>
    </form>
  );
}
