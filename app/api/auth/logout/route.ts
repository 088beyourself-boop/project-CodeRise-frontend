import { isAxiosError } from 'axios';
import { NextResponse } from 'next/server';
import { createServerApi } from '@/lib/api/serverApi';
import {
  clearAuthCookies,
  copySetCookieHeaders,
  getCookieHeader,
} from '@/lib/api/cookieHeaders';

export async function POST() {
  const serverApi = await createServerApi();

  try {
    const apiRes = await serverApi.post('/auth/logout');
    const setCookie = apiRes.headers['set-cookie'];
    const response = new NextResponse(null, { status: 204 });
    copySetCookieHeaders(response, setCookie);
    if (!setCookie) clearAuthCookies(response);
    return response;
  } catch (error) {
    const status = isAxiosError(error) ? error.response?.status : undefined;

    if (status === 401 || status === 403) {
      if (status === 403) {
        return NextResponse.json(
          { message: 'Сесія не дозволяє вихід' },
          { status: 403 },
        );
      }

      let refreshSucceeded = false;
      let refreshSetCookie: string | string[] | undefined;
      try {
        const refreshApi = await createServerApi();
        const refreshRes = await refreshApi.post('/auth/refresh');
        refreshSetCookie = refreshRes.headers['set-cookie'];

        if (refreshRes.status !== 200 || !refreshSetCookie?.length) {
          return NextResponse.json(
            { message: 'Не вдалося оновити сесію' },
            { status: 502 },
          );
        }
        refreshSucceeded = true;

        const refreshedCookieHeader = getCookieHeader(refreshSetCookie);
        const logoutApi = await createServerApi(refreshedCookieHeader);
        const logoutRes = await logoutApi.post('/auth/logout');
        const logoutSetCookie = logoutRes.headers['set-cookie'];
        const response = new NextResponse(null, { status: 204 });
        copySetCookieHeaders(response, logoutSetCookie);
        if (!logoutSetCookie) clearAuthCookies(response);
        return response;
      } catch (refreshError) {
        if (refreshSucceeded) {
          const logoutStatus = isAxiosError(refreshError)
            ? refreshError.response?.status
            : undefined;
          const response = NextResponse.json(
            {
              ...(logoutStatus === 401 && { code: 'LOGOUT_RETRY_FAILED' }),
              message:
                logoutStatus === 403
                  ? 'Повторний logout не дозволено'
                  : logoutStatus
                    ? 'Не вдалося вийти'
                    : 'Не вдалося зв’язатися з сервером',
            },
            { status: logoutStatus ?? 502 },
          );
          copySetCookieHeaders(response, refreshSetCookie);
          return response;
        }

        if (isAxiosError(refreshError)) {
          const refreshStatus = refreshError.response?.status;
          if (refreshStatus === 401) {
            const setCookie = refreshError.response?.headers?.['set-cookie'];
            const response = NextResponse.json(
              {
                code: 'SESSION_INVALID',
                message: 'Сесія більше недійсна',
              },
              { status: 401 },
            );
            copySetCookieHeaders(response, setCookie);
            if (!setCookie) clearAuthCookies(response);
            return response;
          }
          if (refreshStatus === 403) {
            return NextResponse.json(
              { message: 'Сесію неможливо оновити' },
              { status: 403 },
            );
          }
          if (refreshStatus && refreshStatus >= 500) {
            return NextResponse.json(
              { message: 'Не вдалося оновити сесію' },
              { status: refreshStatus },
            );
          }
        }

        return NextResponse.json(
          { message: 'Не вдалося зв’язатися з сервером' },
          { status: 502 },
        );
      }
    }

    if (status && status >= 500) {
      return NextResponse.json({ message: 'Не вдалося вийти' }, { status });
    }

    return NextResponse.json(
      { message: 'Не вдалося зв’язатися з сервером' },
      { status: 502 },
    );
  }
}
