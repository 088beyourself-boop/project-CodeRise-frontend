import { createServerApi } from '@/lib/api/serverApi';
import { copySetCookieHeaders } from '@/lib/api/cookieHeaders';
import { isAxiosError } from 'axios';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();

  try {
    const serverApi = await createServerApi();
    const apiRes = await serverApi.post('/auth/register', body);
    const setCookie = apiRes.headers['set-cookie'];

    if (!setCookie) {
      return NextResponse.json(
        { error: 'Registration response did not include cookies' },
        { status: 502 },
      );
    }

    const response = NextResponse.json(apiRes.data, {
      status: apiRes.status,
    });
    copySetCookieHeaders(response, setCookie);
    return response;
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status;
      if (status) {
        return NextResponse.json(
          {
            error:
              error.response?.data?.error ??
              error.response?.data?.message ??
              error.message,
          },
          { status },
        );
      }
    }

    return NextResponse.json(
      { error: 'Unable to register' },
      { status: 502 },
    );
  }
}
