import type { Metadata } from 'next';
import { Container } from '@/components/common/Container/Container';
import { PageTitle } from '@/components/common/PageTitle/PageTitle';
import { ArticlesContent } from '@/components/article/ArticlesContent/ArticlesContent';
import styles from './page.module.css';

export function generateMetadata(): Metadata {
  return {
    title: 'Статті',
    description: 'Корисні статті про звички та саморозвиток.',
  };
}

export default function ArticlesPage() {
  return (
    <section className={styles.section}>
      <Container>
        <PageTitle className={styles.title}>Статті</PageTitle>

        <ArticlesContent />
      </Container>
    </section>
  );
}
