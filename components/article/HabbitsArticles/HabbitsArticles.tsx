'use client';

import Image from 'next/image';
import Link from 'next/link';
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
              <Image
                className={styles.image}
                src={article.img}
                alt=""
                width={843}
                height={843}
                sizes="(min-width: 1440px) 33vw, (min-width: 768px) 50vw, 100vw"
              />

              <div className={styles.cardContent}>
                <p className={styles.category}>
                  {article.category?.name ?? 'Без категорії'}
                </p>

                <h3 className={styles.cardTitle}>{article.title}</h3>

                <p className={styles.meta}>
                  {article.ownerId?.name ?? 'Невідомий автор'}
                </p>

                <p className={styles.metaLine}>
                  <time dateTime={article.date}>
                    {new Date(article.date).toLocaleDateString('uk-UA', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      timeZone: 'UTC',
                    })}
                  </time>

                  <span className={styles.separator} aria-hidden="true">
                    •
                  </span>

                  <span className={styles.rate}>
                    {article.rate}
                    <Image
                      src="/header/bookmark-logo.svg"
                      alt=""
                      width={16}
                      height={16}
                    />
                  </span>
                </p>

                <div className={styles.cardActions}>
                  <Link
                    className={styles.cardLink}
                    href={`/articles/${article._id}`}
                  >
                    Переглянути статтю
                  </Link>

                  <button
                    className={styles.bookmarkButton}
                    type="button"
                    aria-label="Зберегти статтю"
                    disabled
                  >
                    <Image
                      src="/header/bookmark-logo.svg"
                      alt=""
                      width={24}
                      height={24}
                      style={{ objectFit: 'contain' }}
                    />
                  </button>
                </div>
              </div>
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
