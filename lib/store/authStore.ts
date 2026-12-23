import { User } from '@/types';
import { create } from 'zustand';

type AuthStore = {
  isAuthenticated: boolean;
  isAuthInitialized: boolean;
  hasAuthCheckError: boolean;
  authCheckRetry: number;
  user: User | null;
  setUser: (user: User) => void;
  clearIsAuthenticated: () => void;
  setAuthInitialized: () => void;
  setAuthCheckError: (hasError: boolean) => void;
  retryAuthCheck: () => void;
};

export const useAuthStore = create<AuthStore>()((set) => ({
  isAuthenticated: false,
  isAuthInitialized: false,
  hasAuthCheckError: false,
  authCheckRetry: 0,
  user: null,

  setUser: (user: User) => {
    set(() => ({
      user,
      isAuthenticated: true,
      hasAuthCheckError: false,
    }));
  },

  clearIsAuthenticated: () => {
    set(() => ({
      user: null,
      isAuthenticated: false,
      hasAuthCheckError: false,
    }));
  },

  setAuthInitialized: () => {
    set(() => ({ isAuthInitialized: true }));
  },

  setAuthCheckError: (hasError: boolean) => {
    set(() => ({ hasAuthCheckError: hasError }));
  },

  retryAuthCheck: () => {
    set((state) => ({
      isAuthInitialized: false,
      hasAuthCheckError: false,
      authCheckRetry: state.authCheckRetry + 1,
    }));
  },
}));
