import { createServerApi } from '@/lib/api/serverApi';
import { parseSetCookie } from 'cookie';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET() {
  const cookieStore = await cookies();

  const accessToken = cookieStore.get('accessToken')?.value;
  const refreshToken = cookieStore.get('refreshToken')?.value;

  if (accessToken) {
    return NextResponse.json({ success: true });
  }

  if (refreshToken) {
    try {
      const serverApi = await createServerApi();
      const apiRes = await serverApi.post('/auth/refresh');
      const setCookie = apiRes.headers['set-cookie'];
      if (setCookie) {
        const response = NextResponse.json({ success: true });
        const cookieArray = Array.isArray(setCookie) ? setCookie : [setCookie];

        for (const cookieStr of cookieArray) {
          const parsed = parseSetCookie(cookieStr);

          if (parsed.value) {
            response.cookies.set(parsed.name, parsed.value, parsed);
          }
        }

        return response;
      }
    } catch {
      const response = NextResponse.json({ success: false }, { status: 401 });
      response.cookies.delete('accessToken');
      response.cookies.delete('refreshToken');
      return response;
    }
  }

  return NextResponse.json({ success: false });
}
