'use client';

import { ArticlesCard } from '@/components/common/ArticlesCard/ArticlesCard';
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
                <ArticlesCard article={article} />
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
