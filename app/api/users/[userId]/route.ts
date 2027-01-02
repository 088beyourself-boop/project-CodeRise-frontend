import type { NextRequest } from 'next/server';
import { getBackendApiUrl } from '@/lib/api/backendUrl';

type AuthorProfileContext = {
  params: Promise<{ userId: string }>;
};

export async function GET(
  request: NextRequest,
  { params }: AuthorProfileContext,
) {
  const { userId } = await params;
  const url = `${getBackendApiUrl()}/users/${encodeURIComponent(userId)}${request.nextUrl.search}`;

  try {
    const response = await fetch(url, {
      cache: 'no-store',
      signal: request.signal,
    });

    return Response.json(await response.json(), { status: response.status });
  } catch {
    return Response.json(
      { message: 'Не вдалося завантажити профіль автора.' },
      { status: 502 },
    );
  }
}
