import { Container } from '@/components/common/Container/Container';
import { Logo } from '@/components/common/Logo/Logo';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.container}>
        <Logo />
        <p className={styles.copy}>© CodeRise</p>
      </Container>
    </footer>
  );
}
