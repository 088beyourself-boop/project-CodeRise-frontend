import type { ArticlesParams, ArticlesResponse } from '@/types';
import { clientApi } from './clientApi';

export async function getArticles(
  params: ArticlesParams = {},
  signal?: AbortSignal,
): Promise<ArticlesResponse> {
  const { data } = await clientApi.get<ArticlesResponse>('/articles', {
    baseURL: '/api',
    params,
    signal,
  });

  return data;
}
