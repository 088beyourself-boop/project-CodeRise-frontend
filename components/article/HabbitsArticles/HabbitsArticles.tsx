'use client';

import { ArticlesCard } from '@/components/common/ArticlesCard/ArticlesCard';
import { useEffect } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { getArticles } from '@/lib/api/articles';
import { showErrorToast } from '@/lib/utils/toast';
import { Pagination } from '@/components/common/Pagination/Pagination';
import { Spinner } from '@/components/common/Spinner/Spinner';
import styles from './HabbitsArticles.module.css';

const articlesErrorMessage = 'Не вдалося завантажити статті. Спробуйте ще раз.';

type HabbitsArticlesProps = {
  category?: string;
  perPage: number;
  type?: 'popular';
};

export function HabbitsArticles({
  category,
  perPage,
  type,
}: HabbitsArticlesProps) {
  const {
    data,
    isPending,
    isError,
    errorUpdatedAt,
    hasNextPage,
    fetchNextPage,
    isFetching,
    isFetchNextPageError,
  } = useInfiniteQuery({
    queryKey: ['articles', category, perPage, type],
    queryFn: ({ pageParam, signal }) =>
      getArticles(
        {
          page: pageParam,
          perPage,
          category,
          type,
        },
        signal,
      ),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.hasNextPage ? lastPage.page + 1 : undefined,
  });

  const articles = data?.pages.flatMap((page) => page.data) ?? [];

  useEffect(() => {
    if (isError) showErrorToast(articlesErrorMessage);
  }, [isError, errorUpdatedAt]);

  if (isPending) {
    return <Spinner />;
  }

  if (isError && !data) {
    return <p role="alert">{articlesErrorMessage}</p>;
  }

  return (
    <div className={styles.wrapper}>
      {articles.length === 0 ? (
        <p>Статей не знайдено.</p>
      ) : (
        <ul className={styles.list}>
          {articles.map((article) => (
            <li className={styles.card} key={article._id}>
              <ArticlesCard article={article} />
            </li>
          ))}
        </ul>
      )}

      {isFetching && !hasNextPage && <Spinner />}

      {hasNextPage && (
        <Pagination
          onLoadMore={() => {
            void fetchNextPage();
          }}
          isLoading={isFetching}
          isError={isFetchNextPageError}
        />
      )}
    </div>
  );
}
