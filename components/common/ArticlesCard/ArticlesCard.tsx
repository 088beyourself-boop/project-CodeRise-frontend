'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { SaveArticleButton } from '@/components/article/ArticleDetails/SaveArticleButton';
import { ErrorWhileSavingModal } from '@/components/common/ErrorWhileSavingModal/ErrorWhileSavingModal';
import { useAuthStore } from '@/lib/store/authStore';
import type { Article } from '@/types';
import styles from './ArticlesCard.module.css';

export function ArticlesCard({ article }: { article: Article }) {
  const [showModal, setShowModal] = useState(false);
  const client = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const ready = useAuthStore((state) => state.isAuthInitialized);
  const failed = useAuthStore((state) => state.hasAuthCheckError);
  const saved = user?.savedArticles?.includes(article._id) ?? false;

  function handleSavedChange(id: string, added: boolean) {
    const current = useAuthStore.getState();
    if (!current.user || current.user._id !== user?._id) return;
    const ids = new Set(current.user.savedArticles);
    if (added) ids.add(id);
    else ids.delete(id);
    const updated = { ...current.user, savedArticles: Array.from(ids) };
    current.setUser(updated);
    client.setQueryData(['me'], updated);
    for (const key of ['articles', 'home-articles', 'saved-articles']) {
      void client.invalidateQueries({ queryKey: [key] });
    }
  }
  return (
    <article className={styles.card}>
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
          <Link className={styles.cardLink} href={`/articles/${article._id}`}>
            Переглянути статтю
          </Link>

          <div className={styles.bookmark}>
            {!ready ? (
              <button type="button" disabled aria-label="Перевірка сесії">
                …
              </button>
            ) : failed ? (
              <button
                type="button"
                aria-label="Повторити перевірку сесії"
                onClick={() => useAuthStore.getState().retryAuthCheck()}
              >
                ↻
              </button>
            ) : (
              <SaveArticleButton
                key={JSON.stringify([article._id, user?._id, saved])}
                articleId={article._id}
                initialSaved={saved}
                iconOnly
                isAuthenticated={Boolean(user)}
                onGuestClick={() => setShowModal(true)}
                onSavedChange={handleSavedChange}
              />
            )}
          </div>
        </div>
      </div>
      {showModal && (
        <ErrorWhileSavingModal onClose={() => setShowModal(false)} />
      )}
    </article>
  );
}
