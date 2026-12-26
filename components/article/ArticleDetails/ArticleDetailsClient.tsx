'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { clientApi } from '@/lib/api/clientApi';
import { showErrorToast } from '@/lib/utils/toast';
import { ArticleDetails, type ArticleItem } from './ArticleDetails';

interface ArticleDetailsClientProps {
  article: ArticleItem;
  recommendedArticles?: ArticleItem[];
  recommendedError?: string;
}

function extractSavedIds(payload: unknown): string[] {
  if (!payload || typeof payload !== 'object') {
    return [];
  }

  const record = payload as Record<string, unknown>;
  const root =
    (record.user as Record<string, unknown> | undefined) ??
    (record.data as Record<string, unknown> | undefined) ??
    record;

  const rawList =
    root.savedArticles ??
    root.saved_articles ??
    root.bookmarks ??
    root.favorites ??
    [];

  if (!Array.isArray(rawList)) {
    return [];
  }

  return rawList
    .map((item) => {
      if (typeof item === 'string') {
        return item;
      }
      if (item && typeof item === 'object') {
        const obj = item as Record<string, unknown>;
        return String(obj._id ?? obj.id ?? '');
      }
      return '';
    })
    .filter(Boolean);
}

export function ArticleDetailsClient({
  article,
  recommendedArticles = [],
  recommendedError,
}: ArticleDetailsClientProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [savedArticleIds, setSavedArticleIds] = useState<string[]>([]);

  useEffect(() => {
    if (recommendedError) showErrorToast(recommendedError);
  }, [recommendedError]);

  useEffect(() => {
    const controller = new AbortController();

    const loadCurrentUser = async () => {
      try {
        const response = await clientApi.get('/users/current', {
          signal: controller.signal,
        });

        if (controller.signal.aborted) {
          return;
        }

        setIsAuthenticated(true);
        setSavedArticleIds(extractSavedIds(response.data));
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        if (axios.isAxiosError(error) && error.response?.status === 401) {
          setIsAuthenticated(false);
          setSavedArticleIds([]);
        }
      }
    };

    void loadCurrentUser();

    return () => {
      controller.abort();
    };
  }, []);

  const handleSavedChange = (articleId: string, saved: boolean) => {
    setSavedArticleIds((prev) => {
      const next = new Set(prev);
      if (saved) {
        next.add(articleId);
      } else {
        next.delete(articleId);
      }
      return Array.from(next);
    });
  };

  return (
    <ArticleDetails
      article={article}
      recommendedArticles={recommendedArticles}
      recommendedError={recommendedError}
      isAuthenticated={isAuthenticated}
      savedArticleIds={savedArticleIds}
      onSavedChange={handleSavedChange}
    />
  );
}
