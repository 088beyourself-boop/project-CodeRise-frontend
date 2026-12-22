import { createServerApi } from '@/lib/api/serverApi';
import { AxiosApiError } from '@/types/api';
import { parseSetCookie } from 'cookie';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();

  try {
    const serverApi = await createServerApi();
    const apiRes = await serverApi.post('/auth/register', body);
    const cookieStore = await cookies();
    const setCookie = apiRes.headers['set-cookie'];

    if (setCookie) {
      const cookieArray = Array.isArray(setCookie) ? setCookie : [setCookie];

      for (const cookieStr of cookieArray) {
        const parsed = parseSetCookie(cookieStr);

        if (parsed.value) {
          cookieStore.set(parsed.name, parsed.value, parsed);
        }
      }
      return NextResponse.json(apiRes.data);
    }
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          (error as AxiosApiError).response?.data?.error ??
          (error as AxiosApiError).message,
      },
      {
        status: (error as AxiosApiError).status ?? 502,
      },
    );
  }
}
