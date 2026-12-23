import type { QueryClient } from '@tanstack/react-query';

let queryClient: QueryClient | null = null;

export function setAuthQueryClient(client: QueryClient) {
  queryClient = client;
}

export function clearAuthQueryData() {
  queryClient?.clear();
  queryClient?.setQueryData(['me'], null);
}
