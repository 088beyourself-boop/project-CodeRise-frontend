import { AuthorCard } from '@/components/common/AuthorCard/AuthorCard';
import type { Author } from '@/types';
import styles from './AuthorsList.module.css';

type AuthorsListProps = {
  authors: Author[];
};

export function AuthorsList({ authors }: AuthorsListProps) {
  return (
    <ul className={styles.list}>
      {authors.map((author) => (
        <li key={author._id}>
          <AuthorCard author={author} />
        </li>
      ))}
    </ul>
  );
}
