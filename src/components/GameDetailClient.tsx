'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  Cpu,
  Download,
  ExternalLink,
  HardDrive,
  Layers,
  Loader2,
  Monitor,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { GameItem } from '@/lib/types';
import { sanitizeYoutubeEmbedUrl } from '@/lib/url-safety';
import Tilt3DCard from './Tilt3DCard';

export default function GameDetailClient({ initialGame }: { initialGame: GameItem }) {
  const [game, setGame] = useState<GameItem>(initialGame);
  const [downloading, setDownloading] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const trailerEmbed = sanitizeYoutubeEmbedUrl(game.trailerUrl);

  const handleDownload = async (overrideUrl?: string) => {
    setDownloading(true);
    try {
      const res = await fetch(`/api/games/${encodeURIComponent(game.id)}/download`, {
        method: 'POST',
      });
      if (res.ok) {
        const data = (await res.json()) as {
          downloadsCount: number;
          downloadUrl: string;
        };
        setGame((prev) => ({ ...prev, downloadsCount: data.downloadsCount }));
        window.open(overrideUrl || data.downloadUrl, '_blank', 'noopener,noreferrer');
      } else {
        window.open(overrideUrl || game.downloadUrl, '_blank', 'noopener,noreferrer');
      }
    } catch {
      window.open(overrideUrl || game.downloadUrl, '_blank', 'noopener,noreferrer');
    } finally {
      setDownloading(false);
    }
  };

  const reqEntries = [
    { label: 'Operating System', value: game.requirements?.os },
    { label: 'Processor', value: game.requirements?.processor },
    { label: 'Memory / RAM', value: game.requirements?.memory },
    { label: 'Graphics / GPU', value: game.requirements?.graphics },
    { label: 'Storage Space', value: game.requirements?.storage },
  ].filter((r) => Boolean(r.value));

  return (
    <div style={{ padding: '36px 0 80px', position: 'relative', overflow: 'hidden' }}>
      {/* Cinematic Blurred Game Cover Backdrop */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '460px',
          backgroundImage: `url(${game.coverImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(48px) saturate(1.25)',
          opacity: 0.24,
          transform: 'scale(1.1)',
          maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div className="app-container" style={{ position: 'relative', zIndex: 1 }}>
        <Link
          href="/#vault"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--brand-blue-bright)',
            textDecoration: 'none',
            fontWeight: 700,
            fontSize: '0.92rem',
            marginBottom: '22px',
          }}
        >
          <ArrowLeft size={17} />
          <span>Back to Game Vault</span>
        </Link>

        {/* Top 3D Hero Showcase Card */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px',
            padding: '28px',
            borderRadius: '24px',
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-card)',
            backdropFilter: 'blur(18px)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <Tilt3DCard
            intensity={7}
            style={{
              borderRadius: '16px',
              overflow: 'hidden',
              aspectRatio: '16 / 10',
              background: '#050914',
              border: '1px solid var(--border-light)',
            }}
          >
            <Image
              src={game.coverImage}
              alt={`${game.title} cover art`}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 600px"
              style={{ objectFit: 'cover' }}
            />
          </Tilt3DCard>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span
                style={{
                  padding: '5px 12px',
                  borderRadius: '999px',
                  background: 'rgba(0, 140, 255, 0.22)',
                  color: 'var(--brand-blue-bright)',
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                }}
              >
                {game.platform}
              </span>
              <span
                style={{
                  padding: '5px 12px',
                  borderRadius: '999px',
                  background: 'rgba(255, 30, 66, 0.2)',
                  color: '#ff6c85',
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                }}
              >
                {game.genre}
              </span>
              <span
                className="font-mono"
                style={{
                  padding: '5px 12px',
                  borderRadius: '999px',
                  background: 'var(--bg-subtle)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.78rem',
                }}
              >
                {game.version}
              </span>
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(1.9rem, 3.8vw, 2.9rem)',
                fontWeight: 800,
                lineHeight: 1.08,
              }}
            >
              {game.title}
            </h1>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1.04rem', lineHeight: 1.6 }}>
              {game.tagline}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '10px',
                padding: '14px',
                borderRadius: '14px',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-light)',
                fontSize: '0.84rem',
              }}
            >
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>DEVELOPER</div>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <Layers size={14} color="#00d4ff" />
                  {game.developer}
                </strong>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>FILE SIZE</div>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <HardDrive size={14} color="#00d4ff" />
                  {game.fileSize}
                </strong>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>RELEASE</div>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <Calendar size={14} color="#ff5c77" />
                  {game.releaseYear}
                </strong>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>DOWNLOADS</div>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <Download size={14} color="#ff5c77" />
                  {game.downloadsCount.toLocaleString()}
                </strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: 'auto' }}>
              <button
                type="button"
                onClick={() => handleDownload()}
                disabled={downloading}
                className="btn-gaming-primary"
              >
                {downloading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Download size={18} />
                )}
                <span>
                  {downloading ? 'Preparing Download...' : `Download (${game.fileSize})`}
                </span>
              </button>

              {game.mirrors?.map((mirror, idx) => (
                <button
                  key={`${mirror.label}-${idx}`}
                  type="button"
                  onClick={() => handleDownload(mirror.url)}
                  className="btn-gaming-ghost"
                >
                  <ExternalLink size={16} />
                  <span>
                    {mirror.label}
                    {mirror.fileSize ? ` (${mirror.fileSize})` : ''}
                  </span>
                </button>
              ))}
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--text-muted)',
                fontSize: '0.82rem',
              }}
            >
              <ShieldCheck size={16} color="#00d4ff" />
              <span>Direct verified release link — zero ad-redirect popups</span>
            </div>
          </div>
        </div>

        {/* Description & System Specs */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: reqEntries.length > 0 ? '1.35fr 0.85fr' : '1fr',
            gap: '24px',
            marginTop: '28px',
          }}
        >
          <section
            style={{
              padding: '28px',
              borderRadius: '20px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-light)',
            }}
          >
            <h2
              className="font-display"
              style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '12px' }}
            >
              About &amp; Installation Notes
            </h2>
            <div
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.97rem',
                lineHeight: 1.75,
                whiteSpace: 'pre-line',
              }}
            >
              {game.description}
            </div>

            {game.tags.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '20px' }}>
                {game.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: '5px 12px',
                      borderRadius: '999px',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border-light)',
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </section>

          {reqEntries.length > 0 && (
            <section
              style={{
                padding: '28px',
                borderRadius: '20px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-card)',
              }}
            >
              <h2
                className="font-display"
                style={{
                  fontSize: '1.3rem',
                  fontWeight: 800,
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Cpu size={20} color="#00d4ff" />
                <span>System Requirements</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {reqEntries.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      padding: '12px 14px',
                      borderRadius: '12px',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border-light)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.74rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {item.label}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem', marginTop: '2px' }}>
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Trailer */}
        {trailerEmbed && (
          <section style={{ marginTop: '28px' }}>
            <h2
              className="font-display"
              style={{
                fontSize: '1.35rem',
                fontWeight: 800,
                marginBottom: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Monitor size={20} color="#ff5c77" />
              <span>Gameplay Trailer</span>
            </h2>
            <div
              style={{
                position: 'relative',
                paddingBottom: '56.25%',
                height: 0,
                borderRadius: '20px',
                overflow: 'hidden',
                border: '1px solid var(--border-card)',
              }}
            >
              <iframe
                src={trailerEmbed}
                title={`${game.title} Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  border: 0,
                }}
              />
            </div>
          </section>
        )}

        {/* Screenshots */}
        {game.screenshots.length > 0 && (
          <section style={{ marginTop: '28px' }}>
            <h2
              className="font-display"
              style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '14px' }}
            >
              Screenshots ({game.screenshots.length})
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '16px',
              }}
            >
              {game.screenshots.map((shot, idx) => (
                <button
                  key={`${shot}-${idx}`}
                  type="button"
                  onClick={() => setLightboxImg(shot)}
                  style={{
                    position: 'relative',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    border: '1px solid var(--border-card)',
                    background: '#050914',
                    padding: 0,
                    cursor: 'pointer',
                    aspectRatio: '16 / 9',
                  }}
                >
                  <Image
                    src={shot}
                    alt={`${game.title} screenshot ${idx + 1}`}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 400px"
                    style={{ objectFit: 'cover' }}
                  />
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      {lightboxImg && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImg(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 90,
            background: 'rgba(3, 6, 13, 0.92)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          <button
            type="button"
            aria-label="Close screenshot"
            onClick={() => setLightboxImg(null)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(15,23,42,0.8)',
              color: '#fff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={20} />
          </button>
          <Image
            src={lightboxImg}
            alt="Full screenshot"
            width={1600}
            height={900}
            unoptimized
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'auto',
              height: 'auto',
              maxWidth: '94vw',
              maxHeight: '88vh',
              borderRadius: '14px',
              border: '1px solid rgba(0, 198, 255, 0.4)',
            }}
          />
        </div>
      )}
    </div>
  );
}
