import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (static files)
     * - images (public images directory)
     * - any path with an extension (e.g. .jpg, .png)
     */
    '/((?!api|_next/static|_next/image|images|favicon.ico|.*\\.).*)',
  ],
};

export async function middleware(req: NextRequest) {
  const url = req.nextUrl;

  // Protect /admin routes: verify session and role at the edge/server level
  if (url.pathname.startsWith('/admin')) {
    const token = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token) {
      const signInUrl = new URL('/auth', req.url);
      signInUrl.searchParams.set('callbackUrl', url.pathname);
      return NextResponse.redirect(signInUrl);
    }

    const tokenRole = (token as { role?: string })?.role;
    if (tokenRole !== 'admin' && tokenRole !== 'editor') {
      return NextResponse.redirect(new URL('/', req.url));
    }
  }

  // Get hostname of request (e.g. vcard.rhinternationalsc.com, rhinternationalsc.com, localhost:3000)
  const hostname = req.headers
    .get('host')
    ?.replace('.localhost:3000', `.${process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'rhinternationalsc.com'}`);

  // Check if it's the vcard subdomain
  if (
    hostname === 'vcard.rhinternationalsc.com' ||
    hostname === 'vcard.localhost:3000'
  ) {
    // Rewrite to the vcard directory
    return NextResponse.rewrite(new URL(`/vcard${url.pathname}`, req.url));
  }

  return NextResponse.next();
}
