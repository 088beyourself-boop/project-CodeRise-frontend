import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '@/lib/store/authStore';
import { clearAuthQueryData } from './queryClientRegistry';

type AuthRetryConfig = InternalAxiosRequestConfig & {
  _authRetry?: boolean;
  _skipAuthRefresh?: boolean;
};

export const clientApi = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

let refreshPromise: Promise<void> | null = null;

export function refreshSessionOnce(): Promise<void> {
  if (refreshPromise) return refreshPromise;

  refreshPromise = clientApi
    .post<{ success: boolean }>('/auth/session', undefined, {
      _skipAuthRefresh: true,
    } as AuthRetryConfig)
    .then((response) => {
      if (response.status !== 200 || response.data?.success !== true) {
        throw new Error('Session refresh failed');
      }
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}

const isExcludedFromRefresh = (url?: string) =>
  Boolean(
    url &&
      (
        url.includes('/auth/login') ||
        url.includes('/auth/register') ||
        url.includes('/auth/session') ||
        url.includes('/auth/logout') ||
        url.includes('/auth/refresh')
      ),
  );

clientApi.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const response = error.response;
    const config = error.config as AuthRetryConfig | undefined;

    if (
      !response ||
      response.status !== 401 ||
      !config ||
      isExcludedFromRefresh(config.url) ||
      config._skipAuthRefresh ||
      config._authRetry
    ) {
      return Promise.reject(error);
    }

    try {
      await refreshSessionOnce();
      config._authRetry = true;
      return clientApi.request(config);
    } catch (refreshError) {
      const refreshStatus = axios.isAxiosError(refreshError)
        ? refreshError.response?.status
        : undefined;

      if (refreshStatus === 401 || refreshStatus === 403) {
        if (refreshStatus === 401) {
          useAuthStore.getState().clearIsAuthenticated();
          clearAuthQueryData();
        }
      }

      return Promise.reject(error);
    }
  },
);
