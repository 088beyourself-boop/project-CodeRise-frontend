'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Container } from '@/components/common/Container/Container';
import { Spinner } from '@/components/common/Spinner/Spinner';
import { getArticles } from '@/lib/api/articles';
import styles from './Popular.module.css';
import { useEffect } from 'react';
import { showErrorToast } from '@/lib/utils/toast';

export function Popular() {
  const { data, isPending, isError, errorUpdatedAt } = useQuery({
    queryKey: ['home-articles', 'popular'],
    queryFn: ({ signal }) =>
      getArticles({ page: 1, perPage: 4, type: 'popular' }, signal),
  });

  useEffect(() => {
    if (isError) {
      showErrorToast('Не вдалося завантажити статті.');
    }
  }, [isError, errorUpdatedAt]);

  const articles = data?.data ?? [];

  return (
    <section className={styles.section} aria-labelledby="popular-title">
      <Container>
        <h2 className={styles.title} id="popular-title">
          Популярні статті
        </h2>

        {isPending ? (
          <div className={styles.status}>
            <Spinner />
          </div>
        ) : isError ? (
          <p className={styles.status}>Не вдалося завантажити статті.</p>
        ) : articles.length === 0 ? (
          <p className={styles.status}>Поки що немає статей.</p>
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
                        className={styles.bookmarkIcon}
                        src="/icons/bookmark.svg"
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
                        src="/icons/bookmark.svg"
                        alt=""
                        width={24}
                        height={24}
                      />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.action}>
          <Link className={styles.button} href="/articles">
            Переглянути всі
          </Link>
        </div>
      </Container>
    </section>
  );
}
