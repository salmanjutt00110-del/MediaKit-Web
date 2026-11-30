import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, isSecureRequest } from '@/lib/auth';

export async function POST(request: Request) {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: '',
    httpOnly: true,
    sameSite: 'lax',
    secure: isSecureRequest(request),
    path: '/',
    maxAge: 0,
  });
  return response;
}
