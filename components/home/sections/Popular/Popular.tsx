'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Container } from '@/components/common/Container/Container';
import { Spinner } from '@/components/common/Spinner/Spinner';
import { getArticles } from '@/lib/api/articles';
import styles from './Popular.module.css';

export function Popular() {
  const { data, isPending, isError } = useQuery({
    queryKey: ['home-articles', 'popular'],
    queryFn: ({ signal }) =>
      getArticles({ page: 1, perPage: 4, type: 'popular' }, signal),
  });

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
                    <time dateTime={article.date}>{article.date}</time>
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
