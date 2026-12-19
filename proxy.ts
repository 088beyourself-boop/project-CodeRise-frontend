import { NextResponse, type NextRequest } from 'next/server';

const privateRoutes = ['/profile', '/new-article'];

function matchesRoute(pathname: string, routes: string[]): boolean {
  return routes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPrivateRoute = matchesRoute(pathname, privateRoutes);

  // Temporary route gate based on the 09-auth course example. The Backend
  // session contract is not implemented yet, so only cookie presence is checked.
  const accessToken = request.cookies.get('accessToken')?.value;

  if (isPrivateRoute && !accessToken) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/profile/:path*', '/new-article/:path*'],
};
