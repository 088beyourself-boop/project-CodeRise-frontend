import type { ReactNode } from 'react';
import styles from './layout.module.css';
import { Logo } from '@/components/common/Logo/Logo';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.overlay}>
      <header className={styles.header}>
        <Logo />
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <p className={styles.copy}>© 2027 Щоденці</p>
      </footer>
    </div>
  );
}
