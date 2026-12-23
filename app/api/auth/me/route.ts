import { createServerApi } from '@/lib/api/serverApi';
import { isAxiosError } from 'axios';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const serverApi = await createServerApi();
    const { data } = await serverApi.get('/users/current');
    return NextResponse.json(data);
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
      { error: 'Unable to get current user' },
      { status: 502 },
    );
  }
}
