'use client';

import { useState } from 'react';
import styles from './ArticleDetails.module.css';

interface SaveArticleButtonProps {
  articleId: string;
}

export function SaveArticleButton({ articleId }: SaveArticleButtonProps) {
  const [isSaved, setIsSaved] = useState(false);

  const handleToggleSave = () => {
    setIsSaved((prev) => !prev);
    // Тут пізніше підключиться клієнтський запит/екшен збереження для articleId
    void articleId;
  };

  return (
    <button
      type="button"
      className={styles.saveButton}
      onClick={handleToggleSave}
      aria-pressed={isSaved}
    >
      {isSaved ? 'Збережено' : 'Зберегти'}
    </button>
  );
}
