import type {
  AuthorsParams,
  AuthorsResponse,
  AuthorProfileResponse,
} from '@/types';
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

export async function getAuthorProfile(
  userId: string,
  params: AuthorsParams = {},
  signal?: AbortSignal,
): Promise<AuthorProfileResponse> {
  const { data } = await clientApi.get<AuthorProfileResponse>(
    `/users/${encodeURIComponent(userId)}`,
    { baseURL: '/api', params, signal },
  );

  return data;
}
