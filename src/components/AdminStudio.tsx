'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { upload as blobClientUpload } from '@vercel/blob/client';
import {
  CheckCircle2,
  Cloud,
  Edit3,
  ExternalLink,
  HardDrive,
  ImagePlus,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Plus,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import {
  GAME_GENRES,
  GAME_PLATFORMS,
  type GameGenre,
  type GameItem,
  type GameMirror,
  type GamePlatform,
  type GameRequestMessage,
} from '@/lib/types';
import styles from './AdminStudio.module.css';

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return 'Unknown';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let idx = 0;
  let value = bytes;
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024;
    idx++;
  }
  return `${value >= 100 ? value.toFixed(0) : value.toFixed(2)} ${units[idx]}`;
}

interface GameFormState {
  editingId: string | null;
  title: string;
  tagline: string;
  description: string;
  platform: GamePlatform;
  genre: GameGenre;
  version: string;
  fileSize: string;
  developer: string;
  releaseYear: string;
  coverImage: string;
  screenshots: string[];
  downloadUrl: string;
  downloadFileName: string;
  mirrors: GameMirror[];
  trailerUrl: string;
  tagsText: string;
  featured: boolean;
  reqOs: string;
  reqCpu: string;
  reqRam: string;
  reqGpu: string;
  reqStorage: string;
}

const EMPTY_FORM: GameFormState = {
  editingId: null,
  title: '',
  tagline: '',
  description: '',
  platform: 'PC',
  genre: 'Action',
  version: 'v1.0.0',
  fileSize: '',
  developer: '',
  releaseYear: String(new Date().getFullYear()),
  coverImage: '',
  screenshots: [],
  downloadUrl: '',
  downloadFileName: '',
  mirrors: [],
  trailerUrl: '',
  tagsText: '',
  featured: false,
  reqOs: '',
  reqCpu: '',
  reqRam: '',
  reqGpu: '',
  reqStorage: '',
};

export default function AdminStudio() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [storageMode, setStorageMode] = useState<'vercel-blob' | 'local'>('local');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<'publish' | 'vault' | 'requests'>('publish');
  const [games, setGames] = useState<GameItem[]>([]);
  const [requests, setRequests] = useState<GameRequestMessage[]>([]);
  const [form, setForm] = useState<GameFormState>(EMPTY_FORM);

  const [coverProgress, setCoverProgress] = useState<number | null>(null);
  const [screenProgress, setScreenProgress] = useState<number | null>(null);
  const [buildProgress, setBuildProgress] = useState<number | null>(null);
  const [newScreenshotUrl, setNewScreenshotUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const loadData = useCallback(async () => {
    const [gRes, rRes] = await Promise.all([
      fetch('/api/games', { cache: 'no-store' }),
      fetch('/api/contact', { cache: 'no-store' }),
    ]);
    if (gRes.ok) {
      const gData = (await gRes.json()) as { games: GameItem[] };
      setGames(gData.games || []);
    }
    if (rRes.ok) {
      const rData = (await rRes.json()) as { requests: GameRequestMessage[] };
      setRequests(rData.requests || []);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/admin/session', { cache: 'no-store' });
        const data = (await res.json()) as {
          authenticated: boolean;
          storageMode: 'vercel-blob' | 'local';
        };
        setAuthenticated(Boolean(data.authenticated));
        setStorageMode(data.storageMode || 'local');
        if (data.authenticated) {
          await loadData();
        }
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [loadData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { authenticated?: boolean; error?: string };
      if (!res.ok || !data.authenticated) {
        setLoginError(data.error || 'Incorrect password.');
      } else {
        setAuthenticated(true);
        setPassword('');
        await loadData();
      }
    } catch {
      setLoginError('Network error while signing in.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAuthenticated(false);
  };

  const uploadAsset = async (
    file: File,
    folder: 'media' | 'builds',
    onProgress: (pct: number) => void
  ): Promise<{ url: string; fileName: string; size: number }> => {
    if (storageMode === 'vercel-blob') {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]+/g, '-');
      const pathname = `games/${folder}/${safeName}`;
      const result = await blobClientUpload(pathname, file, {
        access: 'public',
        handleUploadUrl: '/api/upload',
        multipart: file.size > 10 * 1024 * 1024,
        onUploadProgress: (evt) => onProgress(Math.round(evt.percentage)),
      });
      return { url: result.url, fileName: file.name, size: file.size };
    }

    // Local development upload fallback
    onProgress(35);
    const fd = new FormData();
    fd.append('file', file);
    fd.append('folder', folder);
    const res = await fetch('/api/upload/local', { method: 'POST', body: fd });
    const data = (await res.json()) as {
      url?: string;
      fileName?: string;
      size?: number;
      error?: string;
    };
    if (!res.ok || !data.url) {
      throw new Error(data.error || 'Upload failed.');
    }
    onProgress(100);
    return {
      url: data.url,
      fileName: data.fileName || file.name,
      size: data.size || file.size,
    };
  };

  const onCoverFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatusMessage(null);
    setCoverProgress(1);
    try {
      const uploaded = await uploadAsset(file, 'media', setCoverProgress);
      setForm((prev) => ({ ...prev, coverImage: uploaded.url }));
    } catch (err) {
      setStatusMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Cover upload failed.',
      });
    } finally {
      setCoverProgress(null);
    }
  };

  const onScreenshotsChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setStatusMessage(null);
    setScreenProgress(1);
    try {
      const urls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const uploaded = await uploadAsset(files[i], 'media', (p) => {
          setScreenProgress(Math.round(((i + p / 100) / files.length) * 100));
        });
        urls.push(uploaded.url);
      }
      setForm((prev) => ({
        ...prev,
        screenshots: [...prev.screenshots, ...urls],
      }));
    } catch (err) {
      setStatusMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Screenshot upload failed.',
      });
    } finally {
      setScreenProgress(null);
    }
  };

  const onBuildFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatusMessage(null);
    setBuildProgress(1);
    try {
      const uploaded = await uploadAsset(file, 'builds', setBuildProgress);
      setForm((prev) => ({
        ...prev,
        downloadUrl: uploaded.url,
        downloadFileName: uploaded.fileName,
        fileSize: prev.fileSize.trim() ? prev.fileSize : formatBytes(uploaded.size),
      }));
    } catch (err) {
      setStatusMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Game file upload failed.',
      });
    } finally {
      setBuildProgress(null);
    }
  };

  const handleSaveGame = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMessage(null);

    const payload = {
      title: form.title,
      tagline: form.tagline,
      description: form.description,
      platform: form.platform,
      genre: form.genre,
      version: form.version || 'v1.0.0',
      fileSize: form.fileSize || 'Unknown',
      developer: form.developer || 'Independent Studio',
      releaseYear: form.releaseYear || String(new Date().getFullYear()),
      coverImage: form.coverImage,
      screenshots: form.screenshots,
      downloadUrl: form.downloadUrl,
      downloadFileName: form.downloadFileName || undefined,
      mirrors: form.mirrors,
      trailerUrl: form.trailerUrl || undefined,
      tags: form.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      featured: form.featured,
      requirements:
        form.reqOs || form.reqCpu || form.reqRam || form.reqGpu || form.reqStorage
          ? {
              os: form.reqOs || undefined,
              processor: form.reqCpu || undefined,
              memory: form.reqRam || undefined,
              graphics: form.reqGpu || undefined,
              storage: form.reqStorage || undefined,
            }
          : undefined,
    };

    try {
      const isEdit = Boolean(form.editingId);
      const endpoint = isEdit
        ? `/api/games/${encodeURIComponent(form.editingId!)}`
        : '/api/games';
      const res = await fetch(endpoint, {
        method: isEdit ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { game?: GameItem; error?: string };
      if (!res.ok || !data.game) {
        setStatusMessage({ type: 'err', text: data.error || 'Failed to save game.' });
      } else {
        setStatusMessage({
          type: 'ok',
          text: isEdit
            ? `"${data.game.title}" updated successfully!`
            : `"${data.game.title}" published live to the Game Vault!`,
        });
        setForm(EMPTY_FORM);
        await loadData();
      }
    } catch {
      setStatusMessage({ type: 'err', text: 'Network error while saving game.' });
    } finally {
      setSaving(false);
    }
  };

  const handleEditGame = (g: GameItem) => {
    setForm({
      editingId: g.id,
      title: g.title,
      tagline: g.tagline,
      description: g.description,
      platform: g.platform,
      genre: g.genre,
      version: g.version,
      fileSize: g.fileSize,
      developer: g.developer,
      releaseYear: g.releaseYear,
      coverImage: g.coverImage,
      screenshots: g.screenshots || [],
      downloadUrl: g.downloadUrl,
      downloadFileName: g.downloadFileName || '',
      mirrors: g.mirrors || [],
      trailerUrl: g.trailerUrl || '',
      tagsText: (g.tags || []).join(', '),
      featured: g.featured,
      reqOs: g.requirements?.os || '',
      reqCpu: g.requirements?.processor || '',
      reqRam: g.requirements?.memory || '',
      reqGpu: g.requirements?.graphics || '',
      reqStorage: g.requirements?.storage || '',
    });
    setStatusMessage(null);
    setTab('publish');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteGame = async (g: GameItem) => {
    if (!window.confirm(`Delete "${g.title}" permanently from the vault?`)) return;
    const res = await fetch(`/api/games/${encodeURIComponent(g.id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      await loadData();
    }
  };

  if (checkingAuth) {
    return (
      <div className={`app-container ${styles.studioMain}`} style={{ textAlign: 'center', paddingTop: '90px' }}>
        <Loader2 size={34} className="animate-spin" style={{ margin: '0 auto' }} />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className={`app-container ${styles.studioMain}`}>
        <div className={styles.loginWrap}>
          <div style={{ textAlign: 'center', marginBottom: '22px' }}>
            <div
              style={{
                width: '58px',
                height: '58px',
                margin: '0 auto 14px',
                borderRadius: '16px',
                background: 'rgba(0, 140, 255, 0.16)',
                border: '1px solid rgba(0, 200, 255, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--brand-blue-bright)',
              }}
            >
              <Lock size={26} />
            </div>
            <h1 className="font-display" style={{ fontSize: '1.65rem', fontWeight: 800 }}>
              Creator Upload Studio
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px' }}>
              Sign in with your Admin Password to upload, edit, and manage MediaKit Gaming releases.
            </p>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className={styles.field}>
              <label htmlFor="admin-password" className={styles.label}>
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                placeholder="Enter creator password"
                className={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {loginError && (
              <p style={{ color: '#ff5c77', fontSize: '0.88rem', fontWeight: 600 }}>
                {loginError}
              </p>
            )}

            <button type="submit" disabled={loggingIn} className="btn-gaming-primary" style={{ width: '100%' }}>
              {loggingIn ? <Loader2 size={16} className="animate-spin" /> : <Lock size={16} />}
              <span>{loggingIn ? 'Unlocking...' : 'Unlock Creator Studio'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={`app-container ${styles.studioMain}`}>
      <div className={styles.studioHeader}>
        <div>
          <h1 className="font-display" style={{ fontSize: '1.65rem', fontWeight: 800 }}>
            MediaKit Gaming — <span className="gradient-text-gaming">Creator Studio</span>
          </h1>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px',
              marginTop: '6px',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              {storageMode === 'vercel-blob' ? (
                <Cloud size={15} color="#00d4ff" />
              ) : (
                <HardDrive size={15} color="#00d4ff" />
              )}
              Storage:{' '}
              <strong>
                {storageMode === 'vercel-blob' ? 'Vercel Blob CDN (Live)' : 'Local Dev Fallback'}
              </strong>
            </span>
            <span>
              Published Titles: <strong>{games.length}</strong>
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link href="/" className="btn-gaming-ghost" style={{ padding: '10px 16px', fontSize: '0.84rem' }}>
            <ExternalLink size={15} />
            <span>View Public Vault</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="btn-gaming-red"
            style={{ padding: '10px 16px', fontSize: '0.84rem' }}
          >
            <LogOut size={15} />
            <span>Lock Studio</span>
          </button>
        </div>
      </div>

      <div className={styles.tabRow}>
        <button
          type="button"
          className={`${styles.tabBtn} ${tab === 'publish' ? styles.tabBtnActive : ''}`}
          onClick={() => setTab('publish')}
        >
          <UploadCloud size={16} />
          <span>{form.editingId ? 'Edit Game' : 'Upload New Game'}</span>
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${tab === 'vault' ? styles.tabBtnActive : ''}`}
          onClick={() => setTab('vault')}
        >
          <span>Manage Vault ({games.length})</span>
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${tab === 'requests' ? styles.tabBtnActive : ''}`}
          onClick={() => setTab('requests')}
        >
          <Inbox size={16} />
          <span>Game Requests ({requests.length})</span>
        </button>
      </div>

      {tab === 'publish' && (
        <form onSubmit={handleSaveGame} className={styles.formPanel}>
          {statusMessage && (
            <div
              style={{
                marginBottom: '20px',
                padding: '14px 16px',
                borderRadius: '12px',
                border:
                  statusMessage.type === 'ok'
                    ? '1px solid rgba(0, 212, 255, 0.5)'
                    : '1px solid rgba(255, 30, 66, 0.5)',
                background:
                  statusMessage.type === 'ok'
                    ? 'rgba(0, 212, 255, 0.12)'
                    : 'rgba(255, 30, 66, 0.12)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontWeight: 600,
              }}
            >
              <CheckCircle2 size={18} />
              <span>{statusMessage.text}</span>
            </div>
          )}

          <div className={styles.grid2}>
            <div className={styles.field}>
              <label className={styles.label}>Game Title *</label>
              <input
                required
                className={styles.input}
                placeholder="e.g. Cyber Horizon Zero"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Short Tagline *</label>
              <input
                required
                className={styles.input}
                placeholder="One-line hook shown on vault cards"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              />
            </div>
          </div>

          <div className={styles.grid3} style={{ marginTop: '14px' }}>
            <div className={styles.field}>
              <label className={styles.label}>Platform</label>
              <select
                className={styles.select}
                value={form.platform}
                onChange={(e) =>
                  setForm({ ...form, platform: e.target.value as GamePlatform })
                }
              >
                {GAME_PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Genre</label>
              <select
                className={styles.select}
                value={form.genre}
                onChange={(e) => setForm({ ...form, genre: e.target.value as GameGenre })}
              >
                {GAME_GENRES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Version</label>
              <input
                className={styles.input}
                placeholder="v1.0.0"
                value={form.version}
                onChange={(e) => setForm({ ...form, version: e.target.value })}
              />
            </div>
          </div>

          <div className={styles.grid3} style={{ marginTop: '14px' }}>
            <div className={styles.field}>
              <label className={styles.label}>File Size</label>
              <input
                className={styles.input}
                placeholder="Auto-fills on upload or e.g. 2.4 GB"
                value={form.fileSize}
                onChange={(e) => setForm({ ...form, fileSize: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Developer / Studio</label>
              <input
                className={styles.input}
                placeholder="Studio name"
                value={form.developer}
                onChange={(e) => setForm({ ...form, developer: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Release Year</label>
              <input
                className={styles.input}
                placeholder="2026"
                value={form.releaseYear}
                onChange={(e) => setForm({ ...form, releaseYear: e.target.value })}
              />
            </div>
          </div>

          <div className={styles.field} style={{ marginTop: '14px' }}>
            <label className={styles.label}>Full Description &amp; Install Instructions *</label>
            <textarea
              required
              rows={5}
              className={styles.textarea}
              placeholder="Write gameplay overview, features, and step-by-step install notes..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <h2 className={styles.sectionDivider}>Cover Art &amp; Screenshots</h2>
          <div className={styles.grid2}>
            <div className={styles.uploadDropBox}>
              <label className={styles.label}>Cover Image * (Upload or Paste URL)</label>
              <input
                type="file"
                accept="image/*"
                onChange={onCoverFileChange}
                style={{ fontSize: '0.86rem' }}
              />
              {coverProgress !== null && (
                <div className={styles.progressTrack}>
                  <div className={styles.progressBar} style={{ width: `${coverProgress}%` }} />
                </div>
              )}
              <input
                required
                className={styles.input}
                placeholder="https://... or uploaded cover URL"
                value={form.coverImage}
                onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
              />
              {form.coverImage && (
                <div style={{ position: 'relative', width: '100%', height: '150px', borderRadius: '8px', overflow: 'hidden' }}>
                  <Image
                    src={form.coverImage}
                    alt="Cover preview"
                    fill
                    unoptimized
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              )}
            </div>

            <div className={styles.uploadDropBox}>
              <label className={styles.label}>Screenshots (Multiple Upload or URL)</label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={onScreenshotsChange}
                style={{ fontSize: '0.86rem' }}
              />
              {screenProgress !== null && (
                <div className={styles.progressTrack}>
                  <div className={styles.progressBar} style={{ width: `${screenProgress}%` }} />
                </div>
              )}
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  className={styles.input}
                  placeholder="Or paste screenshot URL"
                  value={newScreenshotUrl}
                  onChange={(e) => setNewScreenshotUrl(e.target.value)}
                />
                <button
                  type="button"
                  className="btn-gaming-ghost"
                  style={{ padding: '10px 14px' }}
                  onClick={() => {
                    if (newScreenshotUrl.trim()) {
                      setForm((prev) => ({
                        ...prev,
                        screenshots: [...prev.screenshots, newScreenshotUrl.trim()],
                      }));
                      setNewScreenshotUrl('');
                    }
                  }}
                >
                  <ImagePlus size={16} />
                </button>
              </div>
              {form.screenshots.length > 0 && (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {form.screenshots.map((url, idx) => (
                    <div key={`${url}-${idx}`} style={{ position: 'relative', width: '76px', height: '48px' }}>
                      <Image
                        src={url}
                        alt={`Screenshot ${idx + 1}`}
                        fill
                        unoptimized
                        style={{ objectFit: 'cover', borderRadius: '6px' }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            screenshots: prev.screenshots.filter((_, i) => i !== idx),
                          }))
                        }
                        style={{
                          position: 'absolute',
                          top: '-6px',
                          right: '-6px',
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          border: 'none',
                          background: '#ff1e42',
                          color: '#fff',
                          cursor: 'pointer',
                          fontSize: '0.7rem',
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <h2 className={styles.sectionDivider}>Game Package &amp; Download Mirrors</h2>
          <div className={styles.uploadDropBox}>
            <label className={styles.label}>
              Primary Game Build * (Upload .zip / .rar / .exe / .apk up to 5GB OR Paste External Link)
            </label>
            <input type="file" onChange={onBuildFileChange} style={{ fontSize: '0.88rem' }} />
            {buildProgress !== null && (
              <div>
                <div className={styles.progressTrack}>
                  <div className={styles.progressBar} style={{ width: `${buildProgress}%` }} />
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--brand-blue-bright)' }}>
                  Uploading build: {buildProgress}%
                </span>
              </div>
            )}
            <input
              required
              className={styles.input}
              placeholder="https://... direct Blob URL or Google Drive / Mega / CDN link"
              value={form.downloadUrl}
              onChange={(e) => setForm({ ...form, downloadUrl: e.target.value })}
            />
          </div>

          <div style={{ marginTop: '14px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '8px',
              }}
            >
              <span className={styles.label}>Optional Extra Mirrors</span>
              <button
                type="button"
                className="btn-gaming-ghost"
                style={{ padding: '7px 12px', fontSize: '0.78rem' }}
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    mirrors: [...prev.mirrors, { label: 'Mirror Link', url: '', fileSize: '' }],
                  }))
                }
              >
                <Plus size={14} />
                <span>Add Mirror</span>
              </button>
            </div>
            {form.mirrors.map((mirror, idx) => (
              <div
                key={idx}
                className={styles.grid3}
                style={{ marginBottom: '10px', alignItems: 'center' }}
              >
                <input
                  className={styles.input}
                  placeholder="Label (e.g. Google Drive)"
                  value={mirror.label}
                  onChange={(e) => {
                    const next = [...form.mirrors];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setForm({ ...form, mirrors: next });
                  }}
                />
                <input
                  className={styles.input}
                  placeholder="Mirror URL"
                  value={mirror.url}
                  onChange={(e) => {
                    const next = [...form.mirrors];
                    next[idx] = { ...next[idx], url: e.target.value };
                    setForm({ ...form, mirrors: next });
                  }}
                />
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    className={styles.input}
                    placeholder="Size (optional)"
                    value={mirror.fileSize || ''}
                    onChange={(e) => {
                      const next = [...form.mirrors];
                      next[idx] = { ...next[idx], fileSize: e.target.value };
                      setForm({ ...form, mirrors: next });
                    }}
                  />
                  <button
                    type="button"
                    className="btn-gaming-red"
                    style={{ padding: '10px 12px' }}
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        mirrors: prev.mirrors.filter((_, i) => i !== idx),
                      }))
                    }
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <h2 className={styles.sectionDivider}>System Requirements &amp; Extras</h2>
          <div className={styles.grid3}>
            <div className={styles.field}>
              <label className={styles.label}>OS</label>
              <input
                className={styles.input}
                placeholder="Windows 10/11 64-bit / Android 11+"
                value={form.reqOs}
                onChange={(e) => setForm({ ...form, reqOs: e.target.value })}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Processor / Chipset</label>
              <input
                className={styles.input}
                placeholder="Core i5 / Ryzen 5 / Snapdragon"
                value={form.reqCpu}
                onChange={(e) => setForm({ ...form, reqCpu: e.target.value })}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>RAM / Memory</label>
              <input
                className={styles.input}
                placeholder="8 GB RAM"
                value={form.reqRam}
                onChange={(e) => setForm({ ...form, reqRam: e.target.value })}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Graphics / GPU</label>
              <input
                className={styles.input}
                placeholder="GTX 1060 / RX 580"
                value={form.reqGpu}
                onChange={(e) => setForm({ ...form, reqGpu: e.target.value })}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Storage Needed</label>
              <input
                className={styles.input}
                placeholder="10 GB available space"
                value={form.reqStorage}
                onChange={(e) => setForm({ ...form, reqStorage: e.target.value })}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>YouTube Trailer URL</label>
              <input
                className={styles.input}
                placeholder="https://youtube.com/watch?v=..."
                value={form.trailerUrl}
                onChange={(e) => setForm({ ...form, trailerUrl: e.target.value })}
              />
            </div>
          </div>

          <div className={styles.grid2} style={{ marginTop: '14px', alignItems: 'center' }}>
            <div className={styles.field}>
              <label className={styles.label}>Tags (Comma-separated)</label>
              <input
                className={styles.input}
                placeholder="Action, Open World, Offline, Co-op"
                value={form.tagsText}
                onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
              />
            </div>

            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
                fontWeight: 700,
                paddingTop: '18px',
              }}
            >
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                style={{ width: '18px', height: '18px' }}
              />
              <span>Pin as Featured Release in Vault</span>
            </label>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '26px', flexWrap: 'wrap' }}>
            <button type="submit" disabled={saving} className="btn-gaming-primary">
              {saving ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <UploadCloud size={17} />
              )}
              <span>
                {saving
                  ? 'Saving Release...'
                  : form.editingId
                  ? 'Update Release'
                  : 'Publish Game Live'}
              </span>
            </button>
            {form.editingId && (
              <button
                type="button"
                className="btn-gaming-ghost"
                onClick={() => setForm(EMPTY_FORM)}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      )}

      {tab === 'vault' && (
        <div className={styles.gamesTableList}>
          {games.length === 0 ? (
            <div className={styles.formPanel} style={{ textAlign: 'center', padding: '48px 24px' }}>
              <h3 className="font-display" style={{ fontSize: '1.35rem', marginBottom: '8px' }}>
                No Games Uploaded Yet
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
                Your vault is completely clean. Switch to &ldquo;Upload New Game&rdquo; to publish your first title.
              </p>
              <button
                type="button"
                className="btn-gaming-primary"
                onClick={() => setTab('publish')}
              >
                Upload First Game
              </button>
            </div>
          ) : (
            games.map((g) => (
              <div key={g.id} className={styles.gameRowCard}>
                <div className={styles.thumbMini} style={{ position: 'relative', overflow: 'hidden' }}>
                  <Image
                    src={g.coverImage}
                    alt={g.title}
                    fill
                    unoptimized
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <strong className="font-display" style={{ fontSize: '1.12rem' }}>
                      {g.title}
                    </strong>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        padding: '2px 8px',
                        borderRadius: '999px',
                        background: 'rgba(0, 140, 255, 0.2)',
                        color: 'var(--brand-blue-bright)',
                        fontWeight: 700,
                      }}
                    >
                      {g.platform}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {g.version} · {g.fileSize} · {g.downloadsCount} downloads
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '4px' }}>
                    {g.tagline}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    href={`/games/${g.slug}`}
                    className="btn-gaming-ghost"
                    style={{ padding: '8px 12px', fontSize: '0.8rem' }}
                  >
                    <ExternalLink size={14} />
                  </Link>
                  <button
                    type="button"
                    className="btn-gaming-ghost"
                    style={{ padding: '8px 12px', fontSize: '0.8rem' }}
                    onClick={() => handleEditGame(g)}
                  >
                    <Edit3 size={14} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    className="btn-gaming-red"
                    style={{ padding: '8px 12px', fontSize: '0.8rem' }}
                    onClick={() => handleDeleteGame(g)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'requests' && (
        <div className={styles.gamesTableList}>
          {requests.length === 0 ? (
            <div className={styles.formPanel} style={{ textAlign: 'center', padding: '48px 24px' }}>
              <h3 className="font-display" style={{ fontSize: '1.3rem', marginBottom: '8px' }}>
                No Game Requests Yet
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                When visitors submit requests from the Contact / Game Request form, they will show up here.
              </p>
            </div>
          ) : (
            requests.map((req) => (
              <div key={req.id} className={styles.formPanel} style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <strong className="font-display" style={{ fontSize: '1.08rem' }}>
                    {req.subject}
                  </strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--brand-blue-bright)' }}>
                    {req.platform} · {new Date(req.createdAt).toLocaleString()}
                  </span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '8px' }}>
                  {req.message}
                </p>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                  From: {req.name} ({req.email})
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
