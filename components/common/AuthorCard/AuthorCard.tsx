'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Author } from '@/types';
import styles from './AuthorCard.module.css';

type AuthorCardProps = {
  author: Author;
};

export function AuthorCard({ author }: AuthorCardProps) {
  const { _id, name, avatarUrl, articlesAmount } = author;
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);

  return (
    <article className={styles.card}>
      {avatarUrl && avatarUrl !== failedAvatarUrl ? (
        <Image
          className={styles.avatar}
          src={avatarUrl}
          alt=""
          width={178}
          height={178}
          onError={() => setFailedAvatarUrl(avatarUrl)}
        />
      ) : (
        <span className={styles.avatar} aria-hidden="true">
          {name.charAt(0).toUpperCase()}
        </span>
      )}
      <h2 className={styles.name} title={name}>
        {name}
      </h2>
      <p className={styles.count}>Кількість статей: {articlesAmount}</p>
      <Link
        className={styles.link}
        href={`/authors/${_id}`}
        aria-label={`Переглянути профіль: ${name}`}
      >
        Переглянути профіль
      </Link>
    </article>
  );
}
