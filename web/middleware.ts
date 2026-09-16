import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set('x-pathname', request.nextUrl.pathname);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ['/docs/:path*', '/paginas-web/:path*', '/morce/:path*', '/recalh/:path*', '/chamilo/:path*', '/sistema-electoral/:path*', '/google-workspace-for-education/:path*'],
};
