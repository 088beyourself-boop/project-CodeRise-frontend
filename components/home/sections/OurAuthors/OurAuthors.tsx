import Link from 'next/link';
import { Container } from '@/components/common/Container/Container';
import { AuthorCard } from '@/components/common/AuthorCard/AuthorCard';
import { authors } from '../../homeData';
import styles from './OurAuthors.module.css';

export function OurAuthors() {
  return (
    <section className={styles.section} aria-labelledby="authors-title">
      <Container>
        <h2 className={styles.title} id="authors-title">
          Наші Щоденці
        </h2>

        <ul className={styles.list}>
          {authors.map((author) => (
            <li className={styles.author} key={author._id}>
              <AuthorCard author={author} />
            </li>
          ))}
        </ul>

        <div className={styles.action}>
          <Link className={styles.button} href="/authors">
            Переглянути всіх
          </Link>
        </div>
      </Container>
    </section>
  );
}
