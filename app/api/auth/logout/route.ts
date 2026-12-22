import { isAxiosError } from 'axios';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { createServerApi } from '@/lib/api/serverApi';

export async function POST() {
  const serverApi = await createServerApi();

  try {
    await serverApi.post('/auth/logout');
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
