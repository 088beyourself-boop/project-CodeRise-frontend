'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import { AuthorCard } from '@/components/common/AuthorCard/AuthorCard';
import { getAuthors } from '@/lib/api/authors';
import { useAuthorsPageSize } from './useAuthorsPageSize';
import styles from './AuthorsList.module.css';

export function AuthorsList() {
  const perPage = useAuthorsPageSize();
  const { data, fetchNextPage, hasNextPage, isFetching, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ['authors', perPage],
      enabled: perPage !== undefined,
      initialPageParam: 1,
      queryFn: ({ pageParam, signal }) =>
        getAuthors({ page: pageParam, perPage }, signal),
      getNextPageParam: (lastPage) =>
        lastPage.hasNextPage ? lastPage.page + 1 : undefined,
    });

  const authors = data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <>
      <ul className={styles.list} aria-busy={isFetching}>
        {authors.map((author) => (
          <li key={author._id}>
            <AuthorCard author={author} />
          </li>
        ))}
      </ul>
      {hasNextPage && (
        <button
          className={styles.loadMore}
          type="button"
          disabled={isFetching}
          aria-busy={isFetchingNextPage}
          onClick={() => fetchNextPage({ cancelRefetch: false })}
        >
          {isFetchingNextPage ? 'Завантаження…' : 'Показати ще'}
        </button>
      )}
    </>
  );
}
