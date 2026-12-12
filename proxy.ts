import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { checkSession } from './lib/api/serverApi';

const privateRoutes = ['/notes', '/profile'];
const publicRoutes = ['/sign-in', '/sign-up'];

export async function proxy(request: NextRequest) {
  const cookieStore = await cookies();

  const accessToken = cookieStore.get('accessToken')?.value;
  const refreshToken = cookieStore.get('refreshToken')?.value;

  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join('; ');

  const { pathname } = request.nextUrl;

  const isPrivateRoute = privateRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  const isPublicRoute = publicRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  // Private routes
  if (isPrivateRoute && !accessToken) {
    if (!refreshToken) {
      return NextResponse.redirect(new URL('/sign-in', request.url));
    }

    try {
      const res = await checkSession(cookieHeader);


      const setCookies = res.headers['set-cookie'];

      if (!setCookies) {
        return NextResponse.redirect(new URL('/sign-in', request.url));
      }

      const response = NextResponse.next();

      const cookieArray = Array.isArray(setCookies)
        ? setCookies
        : [setCookies];

      for (const cookie of cookieArray) {
        response.headers.append('Set-Cookie', cookie);
      }

      return response;
    } catch {
      return NextResponse.redirect(new URL('/sign-in', request.url));
    }
  }

  // Public routes
  if (isPublicRoute && accessToken) {
    return NextResponse.redirect(new URL('/profile', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/notes/:path*', '/profile/:path*', '/sign-in', '/sign-up'],
};
