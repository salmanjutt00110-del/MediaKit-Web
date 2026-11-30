import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { del, get, list, put } from '@vercel/blob';
import {
  GAME_GENRES,
  GAME_PLATFORMS,
  type GameCreateInput,
  type GameGenre,
  type GameItem,
  type GamePlatform,
  type GameQueryOptions,
  type GameRequestMessage,
} from './types';

const INDEX_BLOB_PATH = 'catalog/index.json';
const GAME_BLOB_PREFIX = 'catalog/games/';
const INQUIRIES_BLOB_PREFIX = 'catalog/inquiries/';

const LOCAL_DATA_DIR = path.join(process.cwd(), '.data');
const LOCAL_GAMES_FILE = path.join(LOCAL_DATA_DIR, 'games.json');
const LOCAL_REQUESTS_FILE = path.join(LOCAL_DATA_DIR, 'requests.json');

export function isBlobStorageConfigured(): boolean {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN ||
      (process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID)
  );
}

export function slugifyTitle(input: string): string {
  const base = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
  return base || `game-${crypto.randomBytes(3).toString('hex')}`;
}

function normalizePlatform(value: string): GamePlatform {
  return (GAME_PLATFORMS as readonly string[]).includes(value)
    ? (value as GamePlatform)
    : 'PC';
}

function normalizeGenre(value: string): GameGenre {
  return (GAME_GENRES as readonly string[]).includes(value)
    ? (value as GameGenre)
    : 'Action';
}

async function readStreamToText(stream: ReadableStream<Uint8Array>): Promise<string> {
  return await new Response(stream).text();
}

async function readBlobJson<T>(pathname: string): Promise<T | null> {
  try {
    const result = await get(pathname, { access: 'public', useCache: false });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    const text = await readStreamToText(result.stream);
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

async function writeBlobJson(pathname: string, data: unknown): Promise<void> {
  await put(pathname, JSON.stringify(data, null, 2), {
    access: 'public',
    allowOverwrite: true,
    addRandomSuffix: false,
    cacheControlMaxAge: 60,
    contentType: 'application/json',
  });
}

async function ensureLocalDir(): Promise<void> {
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
}

async function readLocalGames(): Promise<GameItem[]> {
  try {
    const raw = await fs.readFile(LOCAL_GAMES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GameItem[]) : [];
  } catch {
    return [];
  }
}

async function writeLocalGames(games: GameItem[]): Promise<void> {
  await ensureLocalDir();
  await fs.writeFile(LOCAL_GAMES_FILE, JSON.stringify(games, null, 2), 'utf8');
}

async function readAllGamesRaw(): Promise<GameItem[]> {
  if (!isBlobStorageConfigured()) {
    return readLocalGames();
  }

  const indexed = await readBlobJson<GameItem[]>(INDEX_BLOB_PATH);
  if (Array.isArray(indexed)) {
    return indexed;
  }

  // Fallback: reconstruct index from individual game blobs if index doesn't exist yet
  const listed = await list({ prefix: GAME_BLOB_PREFIX });
  const items: GameItem[] = [];
  for (const blob of listed.blobs) {
    if (!blob.pathname.endsWith('.json')) continue;
    const item = await readBlobJson<GameItem>(blob.pathname);
    if (item && item.id) items.push(item);
  }
  return items;
}

async function saveAllGamesIndex(games: GameItem[]): Promise<void> {
  if (!isBlobStorageConfigured()) {
    await writeLocalGames(games);
    return;
  }
  await writeBlobJson(INDEX_BLOB_PATH, games);
}

export async function listGames(options: GameQueryOptions = {}): Promise<GameItem[]> {
  let games = await readAllGamesRaw();

  if (options.platform && options.platform !== 'All') {
    const pLower = options.platform.toLowerCase();
    games = games.filter((g) => g.platform.toLowerCase() === pLower);
  }

  if (options.genre && options.genre !== 'All') {
    const gLower = options.genre.toLowerCase();
    games = games.filter((g) => g.genre.toLowerCase() === gLower);
  }

  if (options.q && options.q.trim()) {
    const q = options.q.trim().toLowerCase();
    games = games.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.tagline.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        g.genre.toLowerCase().includes(q) ||
        g.platform.toLowerCase().includes(q) ||
        g.developer.toLowerCase().includes(q) ||
        g.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  const sortBy = options.sort || 'newest';
  games.sort((a, b) => {
    if (sortBy === 'downloads') return b.downloadsCount - a.downloadsCount;
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return games;
}

export async function getGameByIdOrSlug(idOrSlug: string): Promise<GameItem | null> {
  const games = await readAllGamesRaw();
  return games.find((g) => g.id === idOrSlug || g.slug === idOrSlug) || null;
}

export async function createGame(input: GameCreateInput): Promise<GameItem> {
  const games = await readAllGamesRaw();
  const now = new Date().toISOString();
  const id = `gm_${crypto.randomBytes(6).toString('hex')}`;

  let candidateSlug = slugifyTitle(input.slug || input.title);
  if (games.some((g) => g.slug === candidateSlug)) {
    candidateSlug = `${candidateSlug}-${crypto.randomBytes(2).toString('hex')}`;
  }

  const newGame: GameItem = {
    id,
    slug: candidateSlug,
    title: input.title.trim(),
    tagline: input.tagline.trim(),
    description: input.description.trim(),
    platform: normalizePlatform(input.platform),
    genre: normalizeGenre(input.genre),
    version: (input.version || 'v1.0.0').trim(),
    fileSize: (input.fileSize || 'Unknown').trim(),
    developer: (input.developer || 'Independent Studio').trim(),
    releaseYear: (input.releaseYear || String(new Date().getFullYear())).trim(),
    coverImage: input.coverImage.trim(),
    screenshots: (input.screenshots || []).map((s) => s.trim()).filter(Boolean),
    downloadUrl: input.downloadUrl.trim(),
    downloadFileName: input.downloadFileName?.trim() || undefined,
    mirrors: (input.mirrors || []).filter((m) => m.label?.trim() && m.url?.trim()),
    trailerUrl: input.trailerUrl?.trim() || undefined,
    requirements: input.requirements || undefined,
    tags: (input.tags || []).map((t) => t.trim()).filter(Boolean),
    featured: Boolean(input.featured),
    downloadsCount: 0,
    createdAt: now,
    updatedAt: now,
  };

  const next = [newGame, ...games];
  if (isBlobStorageConfigured()) {
    await writeBlobJson(`${GAME_BLOB_PREFIX}${newGame.id}.json`, newGame);
  }
  await saveAllGamesIndex(next);
  return newGame;
}

export async function updateGame(
  idOrSlug: string,
  patch: Partial<GameCreateInput>
): Promise<GameItem | null> {
  const games = await readAllGamesRaw();
  const idx = games.findIndex((g) => g.id === idOrSlug || g.slug === idOrSlug);
  if (idx === -1) return null;

  const existing = games[idx];
  const updated: GameItem = {
    ...existing,
    title: patch.title !== undefined ? patch.title.trim() : existing.title,
    tagline: patch.tagline !== undefined ? patch.tagline.trim() : existing.tagline,
    description:
      patch.description !== undefined ? patch.description.trim() : existing.description,
    platform:
      patch.platform !== undefined ? normalizePlatform(patch.platform) : existing.platform,
    genre: patch.genre !== undefined ? normalizeGenre(patch.genre) : existing.genre,
    version: patch.version !== undefined ? patch.version.trim() : existing.version,
    fileSize: patch.fileSize !== undefined ? patch.fileSize.trim() : existing.fileSize,
    developer:
      patch.developer !== undefined ? patch.developer.trim() : existing.developer,
    releaseYear:
      patch.releaseYear !== undefined ? patch.releaseYear.trim() : existing.releaseYear,
    coverImage:
      patch.coverImage !== undefined ? patch.coverImage.trim() : existing.coverImage,
    screenshots:
      patch.screenshots !== undefined
        ? patch.screenshots.map((s) => s.trim()).filter(Boolean)
        : existing.screenshots,
    downloadUrl:
      patch.downloadUrl !== undefined ? patch.downloadUrl.trim() : existing.downloadUrl,
    downloadFileName:
      patch.downloadFileName !== undefined
        ? patch.downloadFileName.trim() || undefined
        : existing.downloadFileName,
    mirrors:
      patch.mirrors !== undefined
        ? patch.mirrors.filter((m) => m.label?.trim() && m.url?.trim())
        : existing.mirrors,
    trailerUrl:
      patch.trailerUrl !== undefined
        ? patch.trailerUrl.trim() || undefined
        : existing.trailerUrl,
    requirements:
      patch.requirements !== undefined ? patch.requirements : existing.requirements,
    tags:
      patch.tags !== undefined
        ? patch.tags.map((t) => t.trim()).filter(Boolean)
        : existing.tags,
    featured:
      patch.featured !== undefined ? Boolean(patch.featured) : existing.featured,
    updatedAt: new Date().toISOString(),
  };

  games[idx] = updated;
  if (isBlobStorageConfigured()) {
    await writeBlobJson(`${GAME_BLOB_PREFIX}${updated.id}.json`, updated);
  }
  await saveAllGamesIndex(games);
  return updated;
}

export async function deleteGame(idOrSlug: string): Promise<boolean> {
  const games = await readAllGamesRaw();
  const target = games.find((g) => g.id === idOrSlug || g.slug === idOrSlug);
  if (!target) return false;

  const next = games.filter((g) => g.id !== target.id);
  if (isBlobStorageConfigured()) {
    try {
      await del(`${GAME_BLOB_PREFIX}${target.id}.json`);
    } catch {
      // ignore missing individual blob
    }
  }
  await saveAllGamesIndex(next);
  return true;
}

export async function recordGameDownload(idOrSlug: string): Promise<GameItem | null> {
  const games = await readAllGamesRaw();
  const idx = games.findIndex((g) => g.id === idOrSlug || g.slug === idOrSlug);
  if (idx === -1) return null;

  const updated: GameItem = {
    ...games[idx],
    downloadsCount: (games[idx].downloadsCount || 0) + 1,
    updatedAt: new Date().toISOString(),
  };

  games[idx] = updated;
  if (isBlobStorageConfigured()) {
    await writeBlobJson(`${GAME_BLOB_PREFIX}${updated.id}.json`, updated);
  }
  await saveAllGamesIndex(games);
  return updated;
}

export async function saveGameRequest(
  input: Omit<GameRequestMessage, 'id' | 'createdAt'>
): Promise<GameRequestMessage> {
  const entry: GameRequestMessage = {
    id: `req_${crypto.randomBytes(5).toString('hex')}`,
    name: input.name.trim(),
    email: input.email.trim(),
    subject: input.subject.trim(),
    platform: input.platform.trim() || 'PC',
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
  };

  if (!isBlobStorageConfigured()) {
    await ensureLocalDir();
    let existing: GameRequestMessage[] = [];
    try {
      const raw = await fs.readFile(LOCAL_REQUESTS_FILE, 'utf8');
      existing = JSON.parse(raw) as GameRequestMessage[];
    } catch {
      existing = [];
    }
    await fs.writeFile(
      LOCAL_REQUESTS_FILE,
      JSON.stringify([entry, ...existing].slice(0, 200), null, 2),
      'utf8'
    );
    return entry;
  }

  await put(`${INQUIRIES_BLOB_PREFIX}${entry.id}.json`, JSON.stringify(entry, null, 2), {
    access: 'public',
    addRandomSuffix: true,
    contentType: 'application/json',
  });
  return entry;
}

export async function listGameRequests(): Promise<GameRequestMessage[]> {
  if (!isBlobStorageConfigured()) {
    try {
      const raw = await fs.readFile(LOCAL_REQUESTS_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as GameRequestMessage[]) : [];
    } catch {
      return [];
    }
  }
  const listed = await list({ prefix: INQUIRIES_BLOB_PREFIX, limit: 100 });
  const items: GameRequestMessage[] = [];
  for (const blob of listed.blobs) {
    const item = await readBlobJson<GameRequestMessage>(blob.pathname);
    if (item && item.id) items.push(item);
  }
  return items.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
