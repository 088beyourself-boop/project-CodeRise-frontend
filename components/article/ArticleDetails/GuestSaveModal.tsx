'use client';

import { useEffect, useId, type MouseEvent } from 'react';
import Link from 'next/link';
import styles from './ArticleDetails.module.css';

interface GuestSaveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GuestSaveModal({ isOpen, onClose }: GuestSaveModalProps) {
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className={styles.modalBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClick={handleBackdropClick}
    >
      <div className={styles.modalCard}>
        <button
          type="button"
          className={styles.modalClose}
          onClick={onClose}
          aria-label="Закрити вікно"
        >
          ×
        </button>

        <h2 id={titleId} className={styles.modalTitle}>
          Збереження доступне після входу
        </h2>
        <p id={descriptionId} className={styles.modalText}>
          Увійдіть в акаунт або зареєструйтеся, щоб зберігати статті та
          популярні історії до власної добірки.
        </p>

        <div className={styles.modalActions}>
          <Link
            href="/login"
            className={styles.modalPrimaryLink}
            onClick={onClose}
          >
            Увійти
          </Link>
          <Link
            href="/register"
            className={styles.modalSecondaryLink}
            onClick={onClose}
          >
            Зареєструватися
          </Link>
        </div>
      </div>
    </div>
  );
}