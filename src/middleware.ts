import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE, isAuthBypassed, verifySessionToken } from '@/lib/dashboard-session';

const PUBLIC_PATHS = ['/dashboard/login', '/api/admin/auth'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return withNoIndex(NextResponse.next());
  }

  if (isAuthBypassed()) return withNoIndex(NextResponse.next());

  // Fails closed: with no DASHBOARD_PIN configured, verifySessionToken always returns false.
  const authenticated = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (authenticated) return withNoIndex(NextResponse.next());

  if (pathname.startsWith('/api/')) {
    return withNoIndex(NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 }));
  }

  const loginUrl = new URL('/dashboard/login', request.url);
  loginUrl.searchParams.set('redirect', pathname);
  return withNoIndex(NextResponse.redirect(loginUrl));
}

function withNoIndex(response: NextResponse) {
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

export const config = {
  matcher: ['/dashboard/:path*', '/api/admin/:path*'],
};
