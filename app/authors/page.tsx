import type { Metadata } from 'next';
import { AuthorsList } from '@/components/authors/AuthorsList/AuthorsList';
import { Container } from '@/components/common/Container/Container';
import { PageTitle } from '@/components/common/PageTitle/PageTitle';
import styles from './AuthorsPage.module.css';

export function generateMetadata(): Metadata {
  return {
    title: 'Каталог авторів',
    description:
      'Знайомтеся з авторами «Щоденців» і читайте їхні історії про корисні звички та особистий досвід.',
  };
}

export default function AuthorsPage() {
  return (
    <section className={styles.catalog} aria-labelledby="authors-title">
      <Container>
        <PageTitle id="authors-title" className={styles.title}>
          Щоденці
        </PageTitle>
        <AuthorsList />
      </Container>
    </section>
  );
}
