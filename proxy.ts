import { NextRequest, NextResponse } from 'next/server';
import { api } from './lib/api/api';

const privateRoutes = ['/notes', '/profile'];
const publicRoutes = ['/sign-in', '/sign-up'];

export async function proxy(request: NextRequest) {
    const accessToken = request.cookies.get('accessToken')?.value;
    const refreshToken = request.cookies.get('refreshToken')?.value;
    
    const { pathname } = request.nextUrl;

        const isPrivateRoute = privateRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
    );

    const isPublicRoute = publicRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
    );

    if (isPrivateRoute && !accessToken) {
    if (!refreshToken) {
      return NextResponse.redirect(new URL('/sign-in', request.url));
    }

    try {
      const res = await api.get('/auth/session', {
        headers: {
          Cookie: request.cookies.toString(),
        },
      });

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
    return NextResponse.redirect(
      new URL('/notes/filter/all', request.url)
    );
  }

  return NextResponse.next();
}
    
    export const config = {
        matcher: ['/notes/:path*', '/profile/:path*', '/sign-in', '/sign-up']
    };