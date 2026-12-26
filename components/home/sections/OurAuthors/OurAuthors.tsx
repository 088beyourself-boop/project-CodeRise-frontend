
'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Container } from '@/components/common/Container/Container';
import { AuthorCard } from '@/components/common/AuthorCard/AuthorCard';
import { Spinner } from '@/components/common/Spinner/Spinner';
import { getAuthors } from '@/lib/api/authors';
import { showErrorToast } from '@/lib/utils/toast';
import styles from './OurAuthors.module.css';

export function OurAuthors() {
  const { data, isPending, isError, errorUpdatedAt } = useQuery({
    queryKey: ['home-authors'],
    queryFn: ({ signal }) =>
      getAuthors({ page: 1, perPage: 4 }, signal),
  });

  useEffect(() => {
    if (isError) {
      showErrorToast('Не вдалося завантажити авторів.');
    }
  }, [isError, errorUpdatedAt]);

  const authors = data?.data ?? [];

  return (
    <section className={styles.section} aria-labelledby="authors-title">
      <Container>
        <h2 className={styles.title} id="authors-title">
          Наші Щоденці
        </h2>

        {isPending ? (
          <div className={styles.status}>
            <Spinner />
          </div>
        ) : isError ? (
          <p className={styles.status}>Не вдалося завантажити авторів.</p>
        ) : authors.length === 0 ? (
          <p className={styles.status}>Поки що немає авторів.</p>
        ) : (
          <ul className={styles.list}>
            {authors.map((author) => (
              <li className={styles.author} key={author._id}>
                <AuthorCard author={author} />
              </li>
            ))}
          </ul>
        )}

        <div className={styles.action}>
          <Link className={styles.button} href="/authors">
            Переглянути всіх
          </Link>
        </div>
      </Container>
    </section>
  );
}
