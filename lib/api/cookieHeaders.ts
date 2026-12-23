import { NextResponse } from 'next/server';

type SetCookieHeader = string | string[] | undefined;

export function getSetCookieHeaders(
  setCookie: SetCookieHeader,
): string[] {
  if (!setCookie) return [];
  return Array.isArray(setCookie) ? setCookie : [setCookie];
}

export function copySetCookieHeaders(
  response: NextResponse,
  setCookie: SetCookieHeader,
) {
  for (const header of getSetCookieHeaders(setCookie)) {
    response.headers.append('set-cookie', header);
  }
}

export function clearAuthCookies(response: NextResponse) {
  for (const name of ['accessToken', 'refreshToken', 'sessionId']) {
    response.cookies.set(name, '', {
      path: '/',
      expires: new Date(1),
    });
  }
}

export function getCookieHeader(setCookie: string | string[] | undefined) {
  const cookies: string[] = [];

  for (const header of getSetCookieHeaders(setCookie)) {
    const [cookiePair] = header.split(';');
    if (cookiePair?.trim()) cookies.push(cookiePair.trim());
  }

  return cookies.join('; ');
}
