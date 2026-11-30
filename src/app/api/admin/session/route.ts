import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { isBlobStorageConfigured } from '@/lib/games-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    storageMode: isBlobStorageConfigured() ? 'vercel-blob' : 'local',
  });
}
