'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import { AuthorCard } from '@/components/common/AuthorCard/AuthorCard';
import { getAuthors } from '@/lib/api/authors';
import { useAuthorsPageSize } from './useAuthorsPageSize';
import styles from './AuthorsList.module.css';

export function AuthorsList() {
  const perPage = useAuthorsPageSize();
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    isPending,
    isError,
    isPaused,
    refetch,
  } = useInfiniteQuery({
    queryKey: ['authors', perPage],
    enabled: perPage !== undefined,
    retry: false,
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      getAuthors({ page: pageParam, perPage }, signal),
    getNextPageParam: (lastPage) =>
      lastPage.hasNextPage ? lastPage.page + 1 : undefined,
  });

  if (isPending && !isPaused) {
    return (
      <p className={styles.loading} role="status">
        Завантажуємо авторів…
      </p>
    );
  }

  const authors = data?.pages.flatMap((page) => page.data) ?? [];

  if (!authors.length && !isError && !isPaused) {
    return (
      <p className={styles.message} role="status">
        У каталозі поки немає авторів.
      </p>
    );
  }

  function handleLoadMore() {
    if (isError && !isFetchNextPageError) {
      return refetch();
    }

    return fetchNextPage({ cancelRefetch: false });
  }

  const buttonLabel = isError ? 'Спробувати ще раз' : 'Показати ще';

  return (
    <>
      {authors.length > 0 && (
        <ul className={styles.list} aria-busy={isFetching}>
          {authors.map((author) => (
            <li key={author._id}>
              <AuthorCard author={author} />
            </li>
          ))}
        </ul>
      )}
      {isPaused && (
        <p className={styles.message} role="status">
          Очікуємо на відновлення з’єднання…
        </p>
      )}
      {isError && !isPaused && (
        <p className={styles.error} role="alert">
          {isFetchNextPageError
            ? 'Не вдалося завантажити наступну сторінку.'
            : 'Не вдалося завантажити список авторів.'}
        </p>
      )}
      {!isPaused && (hasNextPage || isError) && (
        <button
          className={styles.button}
          type="button"
          disabled={isFetching}
          aria-busy={isFetchingNextPage}
          onClick={handleLoadMore}
        >
          {isFetchingNextPage ? 'Завантаження…' : buttonLabel}
        </button>
      )}
    </>
  );
}
