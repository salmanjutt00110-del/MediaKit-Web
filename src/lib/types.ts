export const GAME_PLATFORMS = [
  'PC',
  'Android',
  'macOS',
  'Linux',
  'Web',
  'Mods',
] as const;

export type GamePlatform = (typeof GAME_PLATFORMS)[number];

export const GAME_GENRES = [
  'Action',
  'Adventure',
  'RPG',
  'FPS / Shooter',
  'Racing',
  'Sports',
  'Strategy',
  'Horror',
  'Simulation',
  'Indie',
  'Arcade',
  'Other',
] as const;

export type GameGenre = (typeof GAME_GENRES)[number];

export interface GameMirror {
  label: string;
  url: string;
  fileSize?: string;
}

export interface GameRequirements {
  os?: string;
  processor?: string;
  memory?: string;
  graphics?: string;
  storage?: string;
}

export interface GameItem {
  id: string;
  slug: string;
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
  downloadFileName?: string;
  mirrors: GameMirror[];
  trailerUrl?: string;
  requirements?: GameRequirements;
  tags: string[];
  featured: boolean;
  downloadsCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface GameCreateInput {
  title: string;
  slug?: string;
  tagline: string;
  description: string;
  platform: GamePlatform;
  genre: GameGenre;
  version: string;
  fileSize: string;
  developer?: string;
  releaseYear?: string;
  coverImage: string;
  screenshots?: string[];
  downloadUrl: string;
  downloadFileName?: string;
  mirrors?: GameMirror[];
  trailerUrl?: string;
  requirements?: GameRequirements;
  tags?: string[];
  featured?: boolean;
}

export interface GameQueryOptions {
  platform?: string;
  genre?: string;
  q?: string;
  sort?: 'newest' | 'downloads' | 'title';
}

export interface GameRequestMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  platform: string;
  message: string;
  createdAt: string;
}
