import { NextResponse } from 'next/server';
import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { isAdminAuthenticated } from '@/lib/auth';
import { isBlobStorageConfigured } from '@/lib/games-store';

export async function POST(request: Request): Promise<NextResponse> {
  if (!isBlobStorageConfigured()) {
    return NextResponse.json(
      { error: 'Vercel Blob token not configured. Use local upload in development.' },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as HandleUploadBody;

    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        const authenticated = await isAdminAuthenticated();
        if (!authenticated) {
          throw new Error('Unauthorized upload request.');
        }

        const isMediaAsset = pathname.startsWith('games/media/');
        const isBuildArchive = pathname.startsWith('games/builds/');
        if (!isMediaAsset && !isBuildArchive) {
          throw new Error('Invalid upload target directory.');
        }

        return {
          allowedContentTypes: isMediaAsset
            ? ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']
            : undefined,
          addRandomSuffix: true,
          maximumSizeInBytes: isMediaAsset
            ? 25 * 1024 * 1024 // 25 MB for cover/screenshots
            : 5 * 1024 * 1024 * 1024, // 5 GB for game archives/installers/APKs
          tokenPayload: JSON.stringify({ scope: 'mediakit-gaming-admin' }),
        };
      },
      onUploadCompleted: async () => {
        // Metadata is persisted when the admin saves the game record via /api/games
      },
    });

    return NextResponse.json(jsonResponse);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Upload initialization failed';
    const status = message.toLowerCase().includes('unauthorized') ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
