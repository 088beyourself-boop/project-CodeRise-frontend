import type { NextRequest } from 'next/server';
import { getBackendApiUrl } from '@/lib/api/backendUrl';

export async function GET(request: NextRequest) {
  try {
    const response = await fetch(`${getBackendApiUrl()}/categories`, {
      cache: 'no-store',
      signal: request.signal,
    });

    return Response.json(await response.json(), {
      status: response.status,
    });
  } catch {
    return Response.json(
      { message: 'Не вдалося завантажити категорії.' },
      { status: 502 },
    );
  }
}
