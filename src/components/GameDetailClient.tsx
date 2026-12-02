'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  Cpu,
  Download,
  ExternalLink,
  HardDrive,
  Loader2,
  Monitor,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { GameItem } from '@/lib/types';
import { getGenreSlug, getPlatformSlug } from '@/lib/seo';
import { sanitizeYoutubeEmbedUrl } from '@/lib/url-safety';

function renderInlineMarkdown(line: string): React.ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} style={{ color: 'var(--text-primary)', fontWeight: 700 }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function FormattedDescription({ text }: { text: string }) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const nodes: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    nodes.push(
      <ul
        key={`ul-${keyPrefix}`}
        style={{
          margin: '6px 0 12px',
          paddingLeft: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '5px',
        }}
      >
        {listItems.map((item, idx) => (
          <li key={idx}>{renderInlineMarkdown(item)}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(String(index));
      return;
    }

    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushList(String(index));
      const level = headingMatch[1].length;
      nodes.push(
        <h3
          key={`h-${index}`}
          className="font-display"
          style={{
            color: 'var(--text-primary)',
            fontSize: level <= 2 ? '1.08rem' : '0.98rem',
            fontWeight: 700,
            marginTop: index === 0 ? '0px' : '16px',
            marginBottom: '6px',
          }}
        >
          {renderInlineMarkdown(headingMatch[2])}
        </h3>
      );
      return;
    }

    const bulletMatch = line.match(/^(?:[-*•]|\d+\.)\s+(.+)$/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
      return;
    }

    flushList(String(index));
    nodes.push(
      <p key={`p-${index}`} style={{ margin: '0 0 10px' }}>
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushList('end');
  return <>{nodes}</>;
}

export default function GameDetailClient({ initialGame }: { initialGame: GameItem }) {
  const [game, setGame] = useState<GameItem>(initialGame);
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const trailerEmbed = sanitizeYoutubeEmbedUrl(game.trailerUrl);
  const platformSlug = getPlatformSlug(game.platform);
  const genreSlug = getGenreSlug(game.genre);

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

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: game.title, text: game.tagline, url: shareUrl });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // ignore cancel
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
    <div style={{ padding: '28px 0 64px' }}>
      <div className="app-container" style={{ maxWidth: '1080px' }}>
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            fontSize: '0.84rem',
            color: 'var(--text-secondary)',
            marginBottom: '22px',
          }}
        >
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--play-green)',
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            <ArrowLeft size={15} />
            <span>Store</span>
          </Link>
          <span>/</span>
          <Link
            href={`/platforms/${platformSlug}`}
            style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 600 }}
          >
            {game.platform}
          </Link>
          <span>/</span>
          <Link
            href={`/genres/${genreSlug}`}
            style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 600 }}
          >
            {game.genre}
          </Link>
          <span>/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{game.title}</span>
        </nav>

        {/* Play Store App Header Card */}
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-light)',
            borderRadius: '20px',
            padding: '28px',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div style={{ display: 'flex', gap: '22px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div
              style={{
                position: 'relative',
                width: '104px',
                height: '104px',
                borderRadius: '22px',
                overflow: 'hidden',
                border: '1px solid var(--border-card)',
                boxShadow: 'var(--shadow-md)',
                flexShrink: 0,
              }}
            >
              <Image
                src={game.coverImage}
                alt={`${game.title} icon`}
                fill
                unoptimized
                sizes="104px"
                style={{ objectFit: 'cover' }}
              />
            </div>

            <div style={{ flex: 1, minWidth: '240px' }}>
              <h1
                className="font-display"
                style={{
                  fontSize: 'clamp(1.7rem, 3.2vw, 2.45rem)',
                  fontWeight: 800,
                  lineHeight: 1.15,
                  color: 'var(--text-primary)',
                }}
              >
                {game.title}
              </h1>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center', marginTop: '6px' }}>
                <span style={{ color: 'var(--play-green)', fontWeight: 700, fontSize: '0.92rem' }}>
                  {game.developer}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>·</span>
                <Link
                  href={`/genres/${genreSlug}`}
                  style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', textDecoration: 'none' }}
                >
                  {game.genre}
                </Link>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginTop: '8px' }}>
                {game.tagline}
              </p>
            </div>
          </div>

          {/* Play Store Metric Bar */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '12px',
              margin: '24px 0',
              padding: '16px 0',
              borderTop: '1px solid var(--border-light)',
              borderBottom: '1px solid var(--border-light)',
              textAlign: 'center',
            }}
          >
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                {game.downloadsCount.toLocaleString()}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Downloads</div>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                {game.fileSize}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Package Size</div>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                {game.version}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Version</div>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                {game.platform}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Platform</div>
            </div>
          </div>

          {/* Primary Play Store Install & Share Actions */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              onClick={() => handleDownload()}
              disabled={downloading}
              className="btn-play-install"
              style={{ minWidth: '210px', padding: '12px 26px', fontSize: '0.98rem' }}
            >
              {downloading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Download size={18} />
              )}
              <span>{downloading ? 'Preparing...' : `Download (${game.fileSize})`}</span>
            </button>

            {game.mirrors?.map((mirror, idx) => (
              <button
                key={`${mirror.label}-${idx}`}
                type="button"
                onClick={() => handleDownload(mirror.url)}
                className="btn-gaming-ghost"
              >
                <ExternalLink size={15} />
                <span>
                  {mirror.label}
                  {mirror.fileSize ? ` (${mirror.fileSize})` : ''}
                </span>
              </button>
            ))}

            <button
              type="button"
              onClick={handleShare}
              className="btn-gaming-ghost"
              style={{ marginLeft: 'auto' }}
            >
              {copied ? <Check size={16} color="var(--play-green)" /> : <Share2 size={16} />}
              <span>{copied ? 'Link Copied' : 'Share'}</span>
            </button>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              marginTop: '14px',
              color: 'var(--text-secondary)',
              fontSize: '0.82rem',
            }}
          >
            <ShieldCheck size={16} color="var(--play-green)" />
            <span>Play Safe Verified · Direct download link with zero popup redirects</span>
          </div>
        </div>

        {/* Play Store Horizontal Media Strip (Cover + Screenshots) */}
        <section style={{ marginTop: '28px' }}>
          <h2 className="font-display" style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '14px' }}>
            Screenshots &amp; Preview
          </h2>
          <div
            style={{
              display: 'flex',
              gap: '14px',
              overflowX: 'auto',
              paddingBottom: '8px',
            }}
          >
            {[game.coverImage, ...(game.screenshots || [])].map((imgUrl, idx) => (
              <button
                key={`${imgUrl}-${idx}`}
                type="button"
                onClick={() => setLightboxImg(imgUrl)}
                style={{
                  position: 'relative',
                  width: '320px',
                  height: '180px',
                  flexShrink: 0,
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid var(--border-card)',
                  background: 'var(--bg-subtle)',
                  padding: 0,
                  cursor: 'pointer',
                }}
              >
                <Image
                  src={imgUrl}
                  alt={`${game.title} screenshot ${idx + 1}`}
                  fill
                  unoptimized
                  sizes="320px"
                  style={{ objectFit: 'cover' }}
                />
              </button>
            ))}
          </div>
        </section>

        {/* About & System Compatibility */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: reqEntries.length > 0 ? '1.35fr 0.85fr' : '1fr',
            gap: '22px',
            marginTop: '24px',
          }}
        >
          <section
            style={{
              padding: '24px',
              borderRadius: '16px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <h2 className="font-display" style={{ fontSize: '1.22rem', fontWeight: 800, marginBottom: '12px' }}>
              About this game
            </h2>
            <div
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.94rem',
                lineHeight: 1.72,
              }}
            >
              <FormattedDescription text={game.description} />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '18px' }}>
              <Link
                href={`/platforms/${platformSlug}`}
                style={{
                  padding: '5px 12px',
                  borderRadius: '999px',
                  background: 'var(--play-green-soft)',
                  color: 'var(--play-green)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                {game.platform}
              </Link>
              <Link
                href={`/genres/${genreSlug}`}
                style={{
                  padding: '5px 12px',
                  borderRadius: '999px',
                  background: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                {game.genre}
              </Link>
              {game.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '999px',
                    background: 'var(--bg-subtle)',
                    color: 'var(--text-secondary)',
                    fontSize: '0.8rem',
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </section>

          {reqEntries.length > 0 && (
            <section
              style={{
                padding: '24px',
                borderRadius: '16px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <h2
                className="font-display"
                style={{
                  fontSize: '1.2rem',
                  fontWeight: 800,
                  marginBottom: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Cpu size={19} color="var(--play-green)" />
                <span>Compatibility &amp; Specs</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {reqEntries.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: 'var(--bg-subtle)',
                    }}
                  >
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {item.label}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', marginTop: '2px' }}>
                      {item.value}
                    </div>
                  </div>
                ))}
                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: 'var(--bg-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.84rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <HardDrive size={15} color="var(--play-green)" />
                  <span>Release Year: {game.releaseYear}</span>
                </div>
              </div>
            </section>
          )}
        </div>

        {trailerEmbed && (
          <section style={{ marginTop: '28px' }}>
            <h2
              className="font-display"
              style={{
                fontSize: '1.22rem',
                fontWeight: 800,
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Monitor size={19} color="var(--brand-red)" />
              <span>Official Trailer</span>
            </h2>
            <div
              style={{
                position: 'relative',
                paddingBottom: '56.25%',
                height: 0,
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid var(--border-card)',
              }}
            >
              <iframe
                src={trailerEmbed}
                title={`${game.title} Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
              />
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
            background: 'rgba(15, 23, 42, 0.9)',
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
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(15,23,42,0.85)',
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
              borderRadius: '12px',
            }}
          />
        </div>
      )}
    </div>
  );
}
