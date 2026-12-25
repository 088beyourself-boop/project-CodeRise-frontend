'use client';

import { useState, type MouseEvent } from 'react';
import axios from 'axios';
import { clientApi } from '@/lib/api/clientApi';
import styles from './ArticleDetails.module.css';

interface SaveArticleButtonProps {
  articleId: string;
  initialSaved?: boolean;
  isAuthenticated: boolean;
  onGuestClick: () => void;
  onSavedChange?: (articleId: string, saved: boolean) => void;
}

export function SaveArticleButton({
  articleId,
  initialSaved = false,
  isAuthenticated,
  onGuestClick,
  onSavedChange,
}: SaveArticleButtonProps) {
  const [overrideSaved, setOverrideSaved] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isSaved = overrideSaved ?? initialSaved;

  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    if (isSubmitting) {
      return;
    }

    if (!isAuthenticated) {
      onGuestClick();
      return;
    }

    const nextSaved = !isSaved;
    const endpoint = `/users/saved/${encodeURIComponent(articleId)}`;

    setOverrideSaved(nextSaved);
    setIsSubmitting(true);

    try {
      if (nextSaved) {
        await clientApi.post(endpoint);
      } else {
        await clientApi.delete(endpoint);
      }
      onSavedChange?.(articleId, nextSaved);
    } catch (error) {
      setOverrideSaved(!nextSaved);
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        onGuestClick();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <button
      type="button"
      className={styles.saveButton}
      onClick={handleClick}
      disabled={isSubmitting}
      aria-pressed={isSaved}
    >
      {isSaved ? 'Збережено' : 'Зберегти'}
    </button>
  );
}
