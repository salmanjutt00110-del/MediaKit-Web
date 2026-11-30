import { revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { getDownloadUrl } from '@vercel/blob';
import { recordGameDownload } from '@/lib/games-store';

export async function POST(
  _req: NextRequest,
  ctx: RouteContext<'/api/games/[id]/download'>
) {
  const { id } = await ctx.params;
  const updated = await recordGameDownload(id);
  if (!updated) {
    return NextResponse.json({ error: 'Game not found.' }, { status: 404 });
  }

  revalidatePath('/');
  revalidatePath(`/games/${updated.slug}`);

  const isVercelBlob = updated.downloadUrl.includes('blob.vercel-storage.com');
  const directDownloadUrl = isVercelBlob
    ? getDownloadUrl(updated.downloadUrl)
    : updated.downloadUrl;

  return NextResponse.json({
    downloadsCount: updated.downloadsCount,
    downloadUrl: directDownloadUrl,
    mirrors: updated.mirrors,
    fileName: updated.downloadFileName || `${updated.slug}-${updated.version}`,
  });
}
