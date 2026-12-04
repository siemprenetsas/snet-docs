import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set('x-pathname', request.nextUrl.pathname);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: [
    '/docs/:path*',
    '/paginas-web',
    '/paginas-web/:path*',
    '/morce',
    '/morce/:path*',
    '/recalh',
    '/recalh/:path*',
    '/chamilo',
    '/chamilo/:path*',
    '/sistema-electoral',
    '/sistema-electoral/:path*',
    '/google-workspace-for-education',
    '/google-workspace-for-education/:path*',
  ],
};
