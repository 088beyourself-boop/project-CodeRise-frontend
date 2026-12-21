'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import styles from './ConfirmModal.module.css';

type ConfirmModalProps = {
  title: string;
  text?: string;
  confirmButtonText: string;
  cancelButtonText: string;
  errorText?: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmModal({
  title,
  text,
  confirmButtonText,
  cancelButtonText,
  errorText,
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (!isLoading) onCancel();
        return;
      }

      if (e.key !== 'Tab') return;

      const buttons = Array.from(
        dialogRef.current?.querySelectorAll<HTMLButtonElement>(
          'button:not(:disabled)',
        ) ?? [],
      );
      const current = buttons.findIndex((b) => b === document.activeElement);
      const isLeaving = e.shiftKey
        ? current <= 0
        : current === -1 || current === buttons.length - 1;

      if (isLeaving) {
        e.preventDefault();
        buttons.at(e.shiftKey ? -1 : 0)?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isLoading, onCancel]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.backdrop}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        if (!isLoading) onCancel();
      }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !isLoading) onCancel();
      }}
    >
      <div className={styles.modal}>
        <button
          type="button"
          className={styles.closeBtn}
          aria-label="Закрити"
          onClick={onCancel}
          disabled={isLoading}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <h2 className={styles.title}>{title}</h2>
        {text && <p className={styles.text}>{text}</p>}

        {errorText && (
          <p className={styles.error} role="alert">
            {errorText}
          </p>
        )}

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelBtn}
            onClick={onCancel}
            disabled={isLoading}
          >
            {cancelButtonText}
          </button>
          <button
            type="button"
            className={styles.confirmBtn}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className={styles.spinner} />
            ) : (
              confirmButtonText
            )}
          </button>
        </div>
      </div>
    </dialog>
  );
}
