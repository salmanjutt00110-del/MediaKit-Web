import { revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { deleteGame, getGameByIdOrSlug, updateGame } from '@/lib/games-store';
import { getGenreSlug, getPlatformSlug } from '@/lib/seo';
import type { GameCreateInput } from '@/lib/types';
import { isSafeAssetUrl } from '@/lib/url-safety';

export const dynamic = 'force-dynamic';

export async function GET(
  _req: NextRequest,
  ctx: RouteContext<'/api/games/[id]'>
) {
  const { id } = await ctx.params;
  const game = await getGameByIdOrSlug(id);
  if (!game) {
    return NextResponse.json({ error: 'Game not found.' }, { status: 404 });
  }
  return NextResponse.json({ game });
}

export async function PATCH(
  request: NextRequest,
  ctx: RouteContext<'/api/games/[id]'>
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await ctx.params;
  try {
    const body = (await request.json()) as Partial<GameCreateInput>;

    if (body.coverImage !== undefined && !isSafeAssetUrl(body.coverImage)) {
      return NextResponse.json({ error: 'Invalid cover image URL.' }, { status: 400 });
    }
    if (body.downloadUrl !== undefined && !isSafeAssetUrl(body.downloadUrl)) {
      return NextResponse.json({ error: 'Invalid download URL.' }, { status: 400 });
    }

    const updated = await updateGame(id, {
      ...body,
      screenshots: body.screenshots?.filter((s) => isSafeAssetUrl(s)),
      mirrors: body.mirrors?.filter(
        (m) => m.label?.trim() && m.url && isSafeAssetUrl(m.url)
      ),
    });

    if (!updated) {
      return NextResponse.json({ error: 'Game not found.' }, { status: 404 });
    }
    revalidatePath('/');
    revalidatePath(`/games/${updated.slug}`);
    revalidatePath(`/platforms/${getPlatformSlug(updated.platform)}`);
    revalidatePath(`/genres/${getGenreSlug(updated.genre)}`);
    revalidatePath('/sitemap.xml');
    return NextResponse.json({ game: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update game.' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  ctx: RouteContext<'/api/games/[id]'>
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await ctx.params;
  const deleted = await deleteGame(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Game not found.' }, { status: 404 });
  }
  revalidatePath('/');
  revalidatePath('/sitemap.xml');
  return NextResponse.json({ deleted: true });
}
