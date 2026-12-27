'use client';

import { useState, type MouseEvent } from 'react';
import axios from 'axios';
import Image from 'next/image';
import { clientApi } from '@/lib/api/clientApi';
import { showErrorToast } from '@/lib/utils/toast';
import styles from './ArticleDetails.module.css';

interface SaveArticleButtonProps {
  articleId: string;
  initialSaved?: boolean;
  iconOnly?: boolean;
  disabled?: boolean;
  isAuthenticated: boolean;
  onGuestClick: () => void;
  onSavedChange?: (articleId: string, saved: boolean) => void;
}

export function SaveArticleButton({
  articleId,
  initialSaved = false,
  iconOnly = false,
  disabled = false,
  isAuthenticated,
  onGuestClick,
  onSavedChange,
}: SaveArticleButtonProps) {
  const [overrideSaved, setOverrideSaved] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isSaved = overrideSaved ?? initialSaved;

  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    if (disabled || isSubmitting) {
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
        return;
      }

      const status = axios.isAxiosError(error)
        ? error.response?.status
        : undefined;
      showErrorToast(
        !status || status === 502
          ? 'Не вдалося зв’язатися із сервером. Спробуйте ще раз.'
          : status >= 500
            ? 'Сервер тимчасово недоступний. Спробуйте пізніше.'
            : nextSaved
              ? 'Не вдалося зберегти статтю. Спробуйте ще раз.'
              : 'Не вдалося видалити статтю зі збережених. Спробуйте ще раз.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <button
      type="button"
      className={iconOnly ? styles.cardBookmarkBtn : styles.saveButton}
      onClick={handleClick}
      disabled={disabled || isSubmitting}
      aria-pressed={isSaved}
      aria-busy={isSubmitting}
      aria-label={
        iconOnly
          ? isSaved
            ? 'Видалити зі збережених'
            : 'Зберегти статтю'
          : undefined
      }
    >
      {iconOnly ? (
        <Image src="/icons/bookmark.svg" alt="" width={24} height={24} />
      ) : isSaved ? (
        'Збережено'
      ) : (
        'Зберегти'
      )}
    </button>
  );
}
