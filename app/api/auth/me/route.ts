import { createServerApi } from '@/lib/api/serverApi';
import { AxiosApiError } from '@/types/api';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const serverApi = await createServerApi();
    const { data } = await serverApi.get('/users/current');
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          (error as AxiosApiError).response?.data?.error ??
          (error as AxiosApiError).message,
      },
      {
        status: (error as AxiosApiError).response?.status ?? 500,
      },
    );
  }
}
