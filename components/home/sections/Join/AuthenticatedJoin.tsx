'use client';

import { Join } from './Join';
import { useAuthStore } from '@/lib/store/authStore';

export function AuthenticatedJoin() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return <Join isAuthenticated={isAuthenticated} />;
}
