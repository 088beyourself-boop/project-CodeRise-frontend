import Image from 'next/image';
import Link from 'next/link';
import styles from './Logo.module.css';

export function Logo() {
  return (
    <Link className={styles.logo} href="/" aria-label="Щоденці — головна">
      <span className={styles.icon} aria-hidden="true">
        <Image
          src="/icons/bookmark-logo.svg"
          alt=""
          width={14}
          height={18}
          priority
        />
      </span>
      <span className={styles.text}>Щоденці</span>
    </Link>
  );
}
