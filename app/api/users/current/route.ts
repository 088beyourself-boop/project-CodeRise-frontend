import { isAxiosError } from 'axios';
import { NextResponse } from 'next/server';
import { createServerApi } from '@/lib/api/serverApi';

export async function GET() {
  const serverApi = await createServerApi();

  try {
    const { data } = await serverApi.get('/users/current');
    return NextResponse.json(data);
  } catch (error) {
    const status = isAxiosError(error) ? error.response?.status : undefined;

    return NextResponse.json(
      { message: 'Не вдалося отримати користувача' },
      { status: status ?? 502 },
    );
  }
}
