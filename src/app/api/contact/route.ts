import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { listGameRequests, saveGameRequest } from '@/lib/games-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const requests = await listGameRequests();
  return NextResponse.json({ requests });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      subject?: string;
      platform?: string;
      message?: string;
    };

    if (!body.name?.trim() || !body.email?.trim() || !body.subject?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: 'Please complete all required fields.' },
        { status: 400 }
      );
    }

    const saved = await saveGameRequest({
      name: body.name,
      email: body.email,
      subject: body.subject,
      platform: body.platform || 'PC',
      message: body.message,
    });

    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Unable to submit your request right now.' },
      { status: 500 }
    );
  }
}
