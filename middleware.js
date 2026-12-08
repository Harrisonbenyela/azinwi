import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

// Keeps signed-out visitors out of /admin. Every admin page and API re-checks the session too.
export async function middleware(req) {
  const token = req.cookies.get('portfolio_admin')?.value;
  const login = new URL('/login', req.url);
  login.searchParams.set('next', req.nextUrl.pathname);
  if (!token) return NextResponse.redirect(login);
  try {
    await jwtVerify(token, new TextEncoder().encode(process.env.AUTH_SECRET || ''));
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(login);
  }
}
export const config = { matcher: ['/admin/:path*'] };
