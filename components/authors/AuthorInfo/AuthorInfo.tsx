'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Author } from '@/types';
import styles from './AuthorInfo.module.css';

type AuthorInfoProps = {
  author: Pick<Author, 'name' | 'avatarUrl' | 'articlesAmount'>;
};

export function AuthorInfo({ author }: AuthorInfoProps) {
  const { name, avatarUrl, articlesAmount } = author;
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);
  const showImage = avatarUrl && avatarUrl !== failedAvatarUrl;

  return (
    <div className={styles.wrapper}>
      {showImage ? (
        <Image
          className={styles.avatar}
          src={avatarUrl}
          alt={`Фото автора: ${name}`}
          width={199}
          height={199}
          loading="eager"
          onError={() => setFailedAvatarUrl(avatarUrl)}
        />
      ) : (
        <span className={styles.avatar} aria-hidden="true">
          {name.charAt(0).toUpperCase()}
        </span>
      )}

      <div className={styles.info}>
        <h1 className={styles.name}>{name}</h1>
        <p className={styles.count}>
          <span className={styles.label}>Кількість статей:</span>{' '}
          {articlesAmount}
        </p>
      </div>
    </div>
  );
}
