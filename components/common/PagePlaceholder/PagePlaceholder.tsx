import { Container } from '../Container/Container';
import { PageTitle } from '../PageTitle/PageTitle';
import styles from './PagePlaceholder.module.css';

type PagePlaceholderProps = Readonly<{
  title: string;
  description: string;
}>;

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.content}>
          <PageTitle>{title}</PageTitle>
          <p className={styles.description}>{description}</p>
        </div>
      </Container>
    </section>
  );
}
