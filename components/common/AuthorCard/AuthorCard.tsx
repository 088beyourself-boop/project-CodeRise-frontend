import Image from 'next/image';
import Link from 'next/link';
import type { Author } from '@/types';

type AuthorCardProps = {
  author: Author;
};

export function AuthorCard({ author }: AuthorCardProps) {
  const { _id, name, avatarUrl, articlesAmount } = author;

  return (
    <article>
      {avatarUrl ? (
        <Image src={avatarUrl} alt="" width={178} height={178} />
      ) : (
        <span aria-hidden="true">{name.charAt(0).toUpperCase()}</span>
      )}
      <h2>{name}</h2>
      <p>Кількість статей: {articlesAmount}</p>
      <Link
        href={`/authors/${_id}`}
        aria-label={`Переглянути профіль: ${name}`}
      >
        Переглянути профіль
      </Link>
    </article>
  );
}
