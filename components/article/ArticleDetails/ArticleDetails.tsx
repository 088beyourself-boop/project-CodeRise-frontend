'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './ArticleDetails.module.css';
import { SaveArticleButton } from './SaveArticleButton';
import { GuestSaveModal } from './GuestSaveModal';
import { ArticlesCard } from '@/components/common/ArticlesCard/ArticlesCard';

export interface ArticleItem {
  id: string;
  title: string;
  author: string;
  publishedAt: string;
  image: string;
  paragraphs: string[];
  category?: string;
  stats?: string;
  isSaved?: boolean;
}

interface ArticleDetailsProps {
  article: ArticleItem;
  recommendedArticles?: ArticleItem[];
  recommendedError?: string;
  isAuthenticated?: boolean;
  isSaveDisabled?: boolean;
  savedArticleIds?: string[];
  onGuestClick?: () => void;
  onSavedChange?: (articleId: string, saved: boolean) => void;
}

const FALLBACK_IMAGE = 'https://placehold.co/640x400/png?text=Article';

export function ArticleDetails({
  article,
  recommendedArticles = [],
  recommendedError,
  isAuthenticated = false,
  isSaveDisabled = false,
  savedArticleIds = [],
  onGuestClick,
  onSavedChange,
}: ArticleDetailsProps) {
  const [isGuestModalOpen, setIsGuestModalOpen] = useState(false);
  const savedSet = new Set(savedArticleIds);

  const handleGuestClick = () => {
    setIsGuestModalOpen(true);
    onGuestClick?.();
  };

  const handleCloseGuestModal = () => {
    setIsGuestModalOpen(false);
  };

  return (
    <div className={styles.page}>
      <section className={styles.wrapper} aria-labelledby="article-heading">
        <article className={styles.article}>
          <div className={styles.hero}>
            <div className={styles.meta}>
              <h1 id="article-heading" className={styles.title}>
                {article.title}
              </h1>
              <p className={styles.metaText}>Автор: {article.author}</p>
              <p className={styles.metaText}>
                Опубліковано: {article.publishedAt}
              </p>
            </div>

            <Image
              src={article.image || FALLBACK_IMAGE}
              alt={article.title}
              width={640}
              height={400}
              className={styles.cover}
            />
          </div>

          <div className={styles.bodyGrid}>
            <div className={styles.content}>
              {article.paragraphs.map((text, index) => (
                <p key={index} className={styles.paragraph}>
                  {text}
                </p>
              ))}
            </div>

            <aside className={styles.saveCard} aria-label="Збереження статті">
              <h2 className={styles.saveTitle}>Збережіть собі статтю</h2>
              <p className={styles.saveText}>
                Вона буде доступна у вашому профілі у розділі збережене
              </p>
              <SaveArticleButton
                key={`${article.id}-${savedSet.has(article.id)}`}
                articleId={article.id}
                initialSaved={savedSet.has(article.id)}
                isAuthenticated={isAuthenticated}
                disabled={isSaveDisabled}
                onGuestClick={handleGuestClick}
                onSavedChange={onSavedChange}
              />
            </aside>
          </div>
        </article>
      </section>

      <section
        className={styles.recommendedSection}
        aria-labelledby="popular-stories-heading"
      >
        <div className={styles.recommendedContainer}>
          <h2 id="popular-stories-heading" className={styles.sectionTitle}>
            Популярні історії
          </h2>
          {recommendedError && <p role="alert">{recommendedError}</p>}
          <div className={styles.cardsGrid}>
            {recommendedArticles.map((story) => (
              <ArticlesCard
                key={story.id}
                article={{
                  _id: story.id,
                  title: story.title,
                  img: story.image || FALLBACK_IMAGE,
                  date: story.publishedAt,
                  rate: Number(story.stats) || 0,
                  category: story.category ? { name: story.category } : null,
                  ownerId: { name: story.author },
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <GuestSaveModal
        isOpen={isGuestModalOpen}
        onClose={handleCloseGuestModal}
      />
    </div>
  );
}
