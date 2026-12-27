'use client';

import Link from 'next/link';
import { useId, useLayoutEffect, useRef } from 'react';
import styles from './ErrorWhileSavingModal.module.css';

export function ErrorWhileSavingModal({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.documentElement.style.overflow = previous;
    };
  }, []);
  return (
    <dialog
      className={styles.dialog}
      ref={ref}
      aria-labelledby={titleId}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.panel}>
        <button
          type="button"
          className={styles.close}
          aria-label="Закрити"
          onClick={onClose}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <h2 className={styles.title} id={titleId}>
          Помилка під час збереження
        </h2>
        <p className={styles.text}>
          Щоб зберегти статтю вам треба увійти, якщо ще немає облікового запису
          зареєструйтесь
        </p>
        <div className={styles.actions}>
          <Link href="/auth/login" onClick={onClose}>
            Увійти
          </Link>
          <Link href="/auth/register" onClick={onClose}>
            Зареєструватись
          </Link>
        </div>
      </div>
    </dialog>
  );
}
