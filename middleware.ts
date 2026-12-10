import { NextResponse, type NextRequest } from 'next/server';

// /PORTFOLIO, /Portfolio, /portfolio/ ... → 301 to /portfolio.
// Not a redirects() entry in next.config.js: Next matches those case-insensitively,
// so a /PORTFOLIO source would also match /portfolio itself and loop. Here the exact
// path is compared instead.
const CANONICAL = '/portfolio';

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname !== CANONICAL && pathname.toLowerCase().replace(/\/+$/, '') === CANONICAL) {
    // Behind Traefik, request.nextUrl carries the container's bind address
    // (https://0.0.0.0:3200/..., measured), so build the target from the headers Traefik
    // forwards. A relative Location is no way out: Next's middleware adapter parses it
    // without a base.
    const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? request.nextUrl.host;
    const proto = request.headers.get('x-forwarded-proto') ?? request.nextUrl.protocol.replace(/:$/, '');
    return NextResponse.redirect(new URL(`${CANONICAL}${search}`, `${proto}://${host}`), 301);
  }

  return NextResponse.next();
}

// The matcher itself is case-sensitive, so it spells out every casing of the segment;
// a trailing slash never reaches here (Next answers 308 without it first).
export const config = {
  matcher: ['/:segment([pP][oO][rR][tT][fF][oO][lL][iI][oO])'],
};
