import { Spinner } from '@/components/common/Spinner/Spinner';
import styles from './Pagination.module.css';

type PaginationProps = {
  onLoadMore: () => void;
  isLoading: boolean;
  isError?: boolean;
};

export function Pagination({
  onLoadMore,
  isLoading,
  isError = false,
}: PaginationProps) {
  const label = isError ? 'Спробувати ще раз' : 'Показати ще';

  return (
    <button
      className={styles.button}
      type="button"
      disabled={isLoading}
      aria-busy={isLoading}
      onClick={onLoadMore}
    >
      {isLoading && <Spinner />}
      {isLoading ? 'Завантаження…' : label}
    </button>
  );
}
