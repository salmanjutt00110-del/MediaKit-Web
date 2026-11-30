import { NextResponse } from 'next/server';
import {
  createSessionToken,
  getSessionCookieConfig,
  verifyPassword,
} from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: string };
    const password = typeof body.password === 'string' ? body.password : '';

    if (!password || !verifyPassword(password)) {
      return NextResponse.json(
        { error: 'Invalid creator studio password.' },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const response = NextResponse.json({ authenticated: true });
    response.cookies.set(getSessionCookieConfig(token, request));
    return response;
  } catch {
    return NextResponse.json(
      { error: 'Invalid login payload.' },
      { status: 400 }
    );
  }
}
