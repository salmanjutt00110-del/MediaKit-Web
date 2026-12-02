import { revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { createGame, listGames } from '@/lib/games-store';
import { getGenreSlug, getPlatformSlug } from '@/lib/seo';
import type { GameCreateInput } from '@/lib/types';
import { isSafeAssetUrl } from '@/lib/url-safety';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const platform = searchParams.get('platform') || undefined;
  const genre = searchParams.get('genre') || undefined;
  const q = searchParams.get('q') || undefined;
  const sortParam = searchParams.get('sort');
  const sort =
    sortParam === 'downloads' || sortParam === 'title' ? sortParam : 'newest';

  const games = await listGames({ platform, genre, q, sort });
  return NextResponse.json({ games, total: games.length });
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<GameCreateInput>;

    if (!body.title?.trim() || !body.tagline?.trim() || !body.description?.trim()) {
      return NextResponse.json(
        { error: 'Title, tagline, and description are required.' },
        { status: 400 }
      );
    }

    if (!body.coverImage || !isSafeAssetUrl(body.coverImage)) {
      return NextResponse.json(
        { error: 'A valid cover image upload or URL is required.' },
        { status: 400 }
      );
    }

    if (!body.downloadUrl || !isSafeAssetUrl(body.downloadUrl)) {
      return NextResponse.json(
        { error: 'A valid game file upload or download URL is required.' },
        { status: 400 }
      );
    }

    const screenshots = (body.screenshots || []).filter((s) => isSafeAssetUrl(s));
    const mirrors = (body.mirrors || []).filter(
      (m) => m.label?.trim() && m.url && isSafeAssetUrl(m.url)
    );

    const created = await createGame({
      title: body.title,
      slug: body.slug,
      tagline: body.tagline,
      description: body.description,
      platform: body.platform || 'PC',
      genre: body.genre || 'Action',
      version: body.version || 'v1.0.0',
      fileSize: body.fileSize || 'Unknown',
      developer: body.developer,
      releaseYear: body.releaseYear,
      coverImage: body.coverImage,
      screenshots,
      downloadUrl: body.downloadUrl,
      downloadFileName: body.downloadFileName,
      mirrors,
      trailerUrl: body.trailerUrl,
      requirements: body.requirements,
      tags: body.tags,
      featured: body.featured,
    });

    revalidatePath('/');
    revalidatePath(`/platforms/${getPlatformSlug(created.platform)}`);
    revalidatePath(`/genres/${getGenreSlug(created.genre)}`);
    revalidatePath('/sitemap.xml');
    return NextResponse.json({ game: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to create game.' },
      { status: 500 }
    );
  }
}
