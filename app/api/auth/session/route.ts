import { createServerApi } from '@/lib/api/serverApi';
import {
  clearAuthCookies,
  copySetCookieHeaders,
} from '@/lib/api/cookieHeaders';
import { isAxiosError } from 'axios';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const serverApi = await createServerApi();
    const apiRes = await serverApi.post('/auth/refresh');
    const setCookie = apiRes.headers['set-cookie'];

    if (apiRes.status === 200 && setCookie) {
      const response = NextResponse.json({ success: true });
      copySetCookieHeaders(response, setCookie);
      return response;
    }

    return NextResponse.json(
      { success: false, error: 'Refresh response did not include cookies' },
      { status: 502 },
    );
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status;
      const setCookie = error.response?.headers?.['set-cookie'];

      if (status === 401 || status === 403) {
        const response = NextResponse.json(
          {
            success: false,
            error:
              error.response?.data?.error ??
              error.response?.data?.message ??
              'Session is no longer valid',
          },
          { status },
        );
        copySetCookieHeaders(response, setCookie);
        if (status === 401 && !setCookie) clearAuthCookies(response);
        return response;
      }

      if (status && status >= 500) {
        return NextResponse.json(
          {
            success: false,
            error:
              error.response?.data?.error ??
              error.response?.data?.message ??
              'Temporary server error',
          },
          { status },
        );
      }
    }

    return NextResponse.json(
      { success: false, error: 'Unable to refresh session' },
      { status: 502 },
    );
  }
}
