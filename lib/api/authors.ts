import type { AuthorsParams, AuthorsResponse } from '@/types';
import { clientApi } from './clientApi';

export async function getAuthors(
  params: AuthorsParams = {},
  signal?: AbortSignal,
): Promise<AuthorsResponse> {
  const { data } = await clientApi.get<AuthorsResponse>('/users', {
    baseURL: '/api',
    params,
    signal,
  });

  return data;
}
