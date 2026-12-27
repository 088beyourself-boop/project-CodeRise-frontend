import type { QueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/lib/store/authStore';

export function syncSavedArticle(
  queryClient: QueryClient,
  userId: string | undefined,
  articleId: string,
  saved: boolean,
) {
  const current = useAuthStore.getState();

  // A response from a previous user must not restore or change the current user.
  if (!current.user || current.user._id !== userId) return;

  const ids = new Set(current.user.savedArticles);
  if (saved) ids.add(articleId);
  else ids.delete(articleId);

  const updated = { ...current.user, savedArticles: Array.from(ids) };
  current.setUser(updated);
  queryClient.setQueryData(['me'], updated);

  for (const key of ['articles', 'home-articles', 'saved-articles']) {
    void queryClient.invalidateQueries({ queryKey: [key] });
  }
}
