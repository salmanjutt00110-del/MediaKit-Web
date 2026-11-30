import { NextResponse } from 'next/server';
import { isBlobStorageConfigured, listGames } from '@/lib/games-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const games = await listGames();
  return NextResponse.json({
    status: 'healthy',
    brand: 'MediaKit Gaming',
    storage: isBlobStorageConfigured() ? 'vercel-blob' : 'local',
    gamesCount: games.length,
    timestamp: new Date().toISOString(),
  });
}
