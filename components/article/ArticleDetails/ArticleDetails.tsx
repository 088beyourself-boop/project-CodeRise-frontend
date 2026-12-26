'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './ArticleDetails.module.css';
import { SaveArticleButton } from './SaveArticleButton';
import { GuestSaveModal } from './GuestSaveModal';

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
    <>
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
                Щоб не загубити корисний матеріал, збережіть його до власної
                добірки.
              </p>
              <SaveArticleButton
                key={`${article.id}-${Boolean(article.isSaved || savedSet.has(article.id))}`}
                articleId={article.id}
                initialSaved={Boolean(
                  article.isSaved || savedSet.has(article.id),
                )}
                isAuthenticated={isAuthenticated}
                onGuestClick={handleGuestClick}
                onSavedChange={onSavedChange}
              />
            </aside>
          </div>
        </article>

        <section
          className={styles.recommendedSection}
          aria-labelledby="popular-stories-heading"
        >
          <h2 id="popular-stories-heading" className={styles.sectionTitle}>
            Популярні історії
          </h2>
          {recommendedError && <p role="alert">{recommendedError}</p>}
          <div className={styles.cardsGrid}>
            {recommendedArticles.map((story) => {
              const initialSaved = Boolean(
                story.isSaved || savedSet.has(story.id),
              );

              return (
                <article key={story.id} className={styles.card}>
                  <Image
                    src={story.image || FALLBACK_IMAGE}
                    alt={story.title}
                    width={400}
                    height={260}
                    className={styles.cardImage}
                  />
                  {story.category && (
                    <span className={styles.cardCategory}>
                      {story.category}
                    </span>
                  )}
                  <h3 className={styles.cardTitle}>
                    <a
                      href={`/articles/${story.id}`}
                      className={styles.cardLink}
                    >
                      {story.title}
                    </a>
                  </h3>
                  <div className={styles.cardFooter}>
                    <p className={styles.cardMetaLine}>
                      <time>{story.publishedAt}</time>
                      {story.stats !== undefined && (
                        <>
                          <span className={styles.separator} aria-hidden="true">
                            •
                          </span>
                          <span className={styles.rate}>
                            {story.stats}
                            <Image
                              src="/icons/bookmark.svg"
                              alt=""
                              width={16}
                              height={16}
                            />
                          </span>
                        </>
                      )}
                    </p>
                    <SaveArticleButton
                      key={`${story.id}-${initialSaved}`}
                      articleId={story.id}
                      iconOnly
                      initialSaved={initialSaved}
                      isAuthenticated={isAuthenticated}
                      onGuestClick={handleGuestClick}
                      onSavedChange={onSavedChange}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </section>

      <GuestSaveModal
        isOpen={isGuestModalOpen}
        onClose={handleCloseGuestModal}
      />
    </>
  );
}
