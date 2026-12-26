'use client';

import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCategories } from '@/lib/api/categories';
import { showErrorToast } from '@/lib/utils/toast';
import { HabbitsArticles } from '../HabbitsArticles/HabbitsArticles';
import { Spinner } from '@/components/common/Spinner/Spinner';
import styles from './ArticlesContent.module.css';

const categoriesErrorMessage = 'Не вдалося завантажити категорії.';

export function ArticlesContent() {
  const [category, setCategory] = useState<string>();
  const [perPage, setPerPage] = useState<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1440px)');

    const updatePerPage = () => {
      setPerPage(mediaQuery.matches ? 9 : 8);
    };

    updatePerPage();

    mediaQuery.addEventListener('change', updatePerPage);

    return () => {
      mediaQuery.removeEventListener('change', updatePerPage);
    };
  }, []);

  const {
    data: categories = [],
    isPending,
    isError,
    errorUpdatedAt,
    refetch,
  } = useQuery({
    queryKey: ['categories'],
    queryFn: ({ signal }) => getCategories(signal),
  });

  useEffect(() => {
    if (isError) showErrorToast(categoriesErrorMessage);
  }, [isError, errorUpdatedAt]);

  return (
    <div className={styles.content}>
      {isPending ? (
        <Spinner />
      ) : isError ? (
        <div role="alert">
          <p>{categoriesErrorMessage}</p>
          <button type="button" onClick={() => void refetch()}>
            Спробувати ще раз
          </button>
        </div>
      ) : (
        <>
          <div className={styles.mobileCategories}>
            <label htmlFor="article-category" className={styles.categoryLabel}>
              Категорії
            </label>

            <div className={styles.selectWrapper}>
              <select
                id="article-category"
                className={styles.categorySelect}
                value={category ?? ''}
                onChange={(event) =>
                  setCategory(event.target.value || undefined)
                }
              >
                <option value="">Всі статті</option>

                {categories.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>

              <svg
                className={styles.selectIcon}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 9L12 15L18 9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <ul className={styles.categories}>
            <li>
              <button
                type="button"
                aria-pressed={category === undefined}
                className={`${styles.categoryButton} ${
                  category === undefined ? styles.active : ''
                }`}
                onClick={() => setCategory(undefined)}
              >
                Всі статті
              </button>
            </li>

            {categories.map((item) => (
              <li key={item._id}>
                <button
                  type="button"
                  aria-pressed={category === item._id}
                  className={`${styles.categoryButton} ${
                    category === item._id ? styles.active : ''
                  }`}
                  onClick={() => setCategory(item._id)}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {perPage === null ? (
        <Spinner />
      ) : (
        <HabbitsArticles
          key={`${category ?? 'all'}-${perPage}`}
          category={category}
          perPage={perPage}
        />
      )}
    </div>
  );
}
