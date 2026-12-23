'use client';

import { getMe, refreshSession } from '@/lib/api/auth';
import { useAuthStore } from '@/lib/store/authStore';
import { useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Spinner } from '@/components/common/Spinner/Spinner';

type Props = {
  children: React.ReactNode;
};

let initializationPromise: Promise<void> | null = null;

const AuthProvider = ({ children }: Props) => {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);
  const clearIsAuthenticated = useAuthStore(
    (state) => state.clearIsAuthenticated,
  );
  const setAuthInitialized = useAuthStore(
    (state) => state.setAuthInitialized,
  );
  const setAuthCheckError = useAuthStore(
    (state) => state.setAuthCheckError,
  );
  const authCheckRetry = useAuthStore(
    (state) => state.authCheckRetry,
  );

  useEffect(() => {
    const initialize = async () => {
      try {
        try {
          const user = await getMe({
            _skipAuthRefresh: true,
          } as Parameters<typeof getMe>[0]);
          setUser(user);
          queryClient.setQueryData(['me'], user);
          return;
        } catch (error) {
          const status = isAxiosError(error)
            ? error.response?.status
            : undefined;

          if (status !== 401) {
            setAuthCheckError(true);
            return;
          }
        }

        try {
          await refreshSession();
          const user = await getMe({
            _skipAuthRefresh: true,
          } as Parameters<typeof getMe>[0]);
          setUser(user);
          queryClient.setQueryData(['me'], user);
        } catch (error) {
          const status = isAxiosError(error)
            ? error.response?.status
            : undefined;

          if (status === 401) {
            clearIsAuthenticated();
            queryClient.setQueryData(['me'], null);
          } else {
            setAuthCheckError(true);
          }
        }
      } finally {
        setAuthInitialized();
      }
    };

    if (!initializationPromise) {
      initializationPromise = initialize();
    }

    void initializationPromise.finally(() => {
      initializationPromise = null;
    });
  }, [
    clearIsAuthenticated,
    authCheckRetry,
    queryClient,
    setAuthCheckError,
    setAuthInitialized,
    setUser,
  ]);

  return children;
};

type ProtectedRouteProps = {
  children: React.ReactNode;
};

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const isAuthInitialized = useAuthStore(
    (state) => state.isAuthInitialized,
  );
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasAuthCheckError = useAuthStore(
    (state) => state.hasAuthCheckError,
  );
  const retryAuthCheck = useAuthStore(
    (state) => state.retryAuthCheck,
  );

  useEffect(() => {
    if (
      isAuthInitialized &&
      !isAuthenticated &&
      !hasAuthCheckError
    ) {
      router.replace('/auth/login');
    }
  }, [
    hasAuthCheckError,
    isAuthInitialized,
    isAuthenticated,
    router,
  ]);

  if (!isAuthInitialized) {
    return <Spinner />;
  }

  if (hasAuthCheckError) {
    return (
      <div>
        <p>Не вдалося перевірити авторизацію.</p>
        <button type="button" onClick={retryAuthCheck}>
          Спробувати ще раз
        </button>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return children;
}

export default AuthProvider;
