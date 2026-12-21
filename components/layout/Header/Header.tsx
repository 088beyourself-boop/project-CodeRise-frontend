import Link from 'next/link';
import { Container } from '@/components/common/Container/Container';
import { Logo } from '@/components/common/Logo/Logo';
import styles from './Header.module.css';

const navigation = [
  { href: '/articles', label: 'Статті' },
  { href: '/authors', label: 'Щоденці' },
  { href: '/auth/login', label: 'Вхід' },
  { href: '/auth/register', label: 'Реєстрація' },
] as const;

export function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.container}>
        <Logo />
        <nav className={styles.navigation} aria-label="Основна навігація">
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
