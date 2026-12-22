import { isAxiosError } from 'axios';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { createServerApi } from '@/lib/api/serverApi';

export async function POST() {
  const serverApi = await createServerApi();

  try {
    const res = await serverApi.post('/auth/refresh');
    const SetCookie = res.headers['set-cookie'] ?? [];
    const newCookie = SetCookie.map((c) => c.split(';')[0]).join('; ');

    await serverApi.post('/auth/logout', undefined, {
      headers: { Cookie: newCookie },
    });
  } catch (error) {
    const status = isAxiosError(error) ? error.response?.status : undefined;

    if (status !== 401) {
      return NextResponse.json(
        { message: 'Не вдалося вийти' },
        { status: status ?? 502 },
      );
    }
  }

  const cookieStore = await cookies();
  cookieStore.delete('accessToken');
  cookieStore.delete('refreshToken');
  cookieStore.delete('sessionId');

  return new NextResponse(null, { status: 204 });
}
