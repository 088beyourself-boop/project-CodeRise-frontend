import { AuthorCard } from '@/components/common/AuthorCard/AuthorCard';
import type { Author } from '@/types';

type AuthorsListProps = {
  authors: Author[];
};

export function AuthorsList({ authors }: AuthorsListProps) {
  return (
    <ul>
      {authors.map((author) => (
        <li key={author._id}>
          <AuthorCard author={author} />
        </li>
      ))}
    </ul>
  );
}
