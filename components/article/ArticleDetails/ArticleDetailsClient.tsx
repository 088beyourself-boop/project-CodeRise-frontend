'use client';

import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/lib/store/authStore';
import { syncSavedArticle } from '@/lib/api/savedArticles';
import { showErrorToast } from '@/lib/utils/toast';
import { ArticleDetails, type ArticleItem } from './ArticleDetails';

interface ArticleDetailsClientProps {
  article: ArticleItem;
  recommendedArticles?: ArticleItem[];
  recommendedError?: string;
}

export function ArticleDetailsClient({
  article,
  recommendedArticles = [],
  recommendedError,
}: ArticleDetailsClientProps) {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const ready = useAuthStore((state) => state.isAuthInitialized);
  const failed = useAuthStore((state) => state.hasAuthCheckError);
  const retryAuthCheck = useAuthStore((state) => state.retryAuthCheck);

  useEffect(() => {
    if (recommendedError) showErrorToast(recommendedError);
  }, [recommendedError]);

  const handleSavedChange = (articleId: string, saved: boolean) => {
    syncSavedArticle(queryClient, user?._id, articleId, saved);
  };

  return (
    <>
      {failed && (
        <div role="alert">
          <p>Не вдалося перевірити авторизацію.</p>
          <button type="button" onClick={retryAuthCheck}>
            Спробувати ще раз
          </button>
        </div>
      )}
      <ArticleDetails
        key={user?._id ?? 'guest'}
        article={article}
        recommendedArticles={recommendedArticles}
        recommendedError={recommendedError}
        isAuthenticated={Boolean(user)}
        isSaveDisabled={!ready || failed}
        savedArticleIds={user?.savedArticles ?? []}
        onSavedChange={handleSavedChange}
      />
    </>
  );
}
