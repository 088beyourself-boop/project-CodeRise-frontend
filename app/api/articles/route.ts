import type { NextRequest } from 'next/server';
import { getBackendApiUrl } from '@/lib/api/backendUrl';

export async function GET(request: NextRequest) {
  const url = `${getBackendApiUrl()}/articles${request.nextUrl.search}`;

  try {
    const response = await fetch(url, {
      cache: 'no-store',
      signal: request.signal,
    });

    return Response.json(await response.json(), { status: response.status });
  } catch {
    return Response.json(
      { message: 'Не вдалося завантажити список статей.' },
      { status: 502 },
    );
  }
}
