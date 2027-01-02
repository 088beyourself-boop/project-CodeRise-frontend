'use client';

import { useEffect } from 'react';
import { notFound } from 'next/navigation';
import { useInfiniteQuery } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { AuthorInfo } from '@/components/authors/AuthorInfo/AuthorInfo';
import { ArticlesCard } from '@/components/common/ArticlesCard/ArticlesCard';
import { MessageNoStories } from '@/components/common/MessageNoStories/MessageNoStories';
import { Pagination } from '@/components/common/Pagination/Pagination';
import { Spinner } from '@/components/common/Spinner/Spinner';
import { getAuthorProfile } from '@/lib/api/authors';
import { showErrorToast } from '@/lib/utils/toast';
import styles from './AuthorProfile.module.css';

const ARTICLES_PER_PAGE = 6;
const profileErrorMessage = 'Не вдалося завантажити профіль автора.';
const articlesErrorMessage = 'Не вдалося завантажити статті. Спробуйте ще раз.';

export function AuthorProfile({ authorId }: { authorId: string }) {
  const {
    data,
    error,
    errorUpdatedAt,
    isPending,
    isFetching,
    hasNextPage,
    fetchNextPage,
    isFetchNextPageError,
  } = useInfiniteQuery({
    queryKey: ['articles', 'author', authorId],
    queryFn: ({ pageParam, signal }) =>
      getAuthorProfile(
        authorId,
        { page: pageParam, perPage: ARTICLES_PER_PAGE },
        signal,
      ),
    initialPageParam: 1,
    getNextPageParam: ({ articles }) =>
      articles.hasNextPage ? articles.page + 1 : undefined,
    retry: false,
  });

  const status = isAxiosError(error) ? error.response?.status : undefined;
  const isNotFound = !data && (status === 400 || status === 404);
  const errorMessage = data ? articlesErrorMessage : profileErrorMessage;

  useEffect(() => {
    if (error && !isNotFound) showErrorToast(errorMessage);
  }, [error, errorUpdatedAt, isNotFound, errorMessage]);

  if (isPending) {
    return (
      <p role="status">
        <Spinner />
        Завантажуємо профіль…
      </p>
    );
  }

  if (isNotFound) notFound();

  if (!data) return <p role="alert">{errorMessage}</p>;

  const author = data.pages[0].user;
  const articles = data.pages.flatMap((page) => page.articles.data);

  return (
    <>
      <AuthorInfo author={author} />
      <section className={styles.articles} aria-labelledby="articles-title">
        <h2 id="articles-title" className={styles.title}>
          Статті
        </h2>

        {articles.length === 0 ? (
          <MessageNoStories
            text="Цей користувач ще не публікував статей"
            buttonText="Назад до статей"
            href="/articles"
          />
        ) : (
          <ul className={styles.list} aria-busy={isFetching}>
            {articles.map((article) => (
              <li key={article._id}>
                <ArticlesCard article={article} />
              </li>
            ))}
          </ul>
        )}

        {hasNextPage && (
          <div className={styles.more}>
            <Pagination
              onLoadMore={() => void fetchNextPage()}
              isLoading={isFetching}
              isError={isFetchNextPageError}
            />
          </div>
        )}
      </section>
    </>
  );
}
