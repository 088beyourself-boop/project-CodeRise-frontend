import type { Category } from '@/types/category';
import { clientApi } from './clientApi';

export async function getCategories(
  signal?: AbortSignal,
): Promise<Category[]> {
  const { data } = await clientApi.get<Category[]>(
    '/categories',
    {
      baseURL: '/api',
      signal,
    },
  );

  return data;
}