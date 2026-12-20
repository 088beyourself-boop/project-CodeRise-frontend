import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/common/Container/Container';
import { Logo } from '@/components/common/Logo/Logo';
import styles from './Footer.module.css';

const navigation = [
  { href: '/', label: 'Головна' },
  { href: '/articles', label: 'Статті' },
  { href: '/authors', label: 'Щоденці' },
];

const socialLinks = [
  { href: 'https://www.facebook.com/', label: 'Facebook', icon: 'facebook' },
  { href: 'https://www.instagram.com/', label: 'Instagram', icon: 'instagram' },
  { href: 'https://x.com/', label: 'X', icon: 'x' },
  { href: 'https://www.youtube.com/', label: 'YouTube', icon: 'youtube' },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brand}>
            <Logo />
          </div>

          <ul
            className={styles.socialLinks}
            aria-label="Соціальні мережі"
            role="list"
          >
            {socialLinks.map(({ href, label, icon }) => (
              <li key={icon}>
                <a
                  className={styles.socialLink}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label + ' (відкриється в новій вкладці)'}
                >
                  <span className={styles.mobileIcon} aria-hidden="true">
                    <Image
                      src={'/icons/footer/' + icon + '-32.svg'}
                      alt=""
                      width={32}
                      height={32}
                    />
                  </span>
                  <span className={styles.largeIcon} aria-hidden="true">
                    <Image
                      src={'/icons/footer/' + icon + '-24.svg'}
                      alt=""
                      width={24}
                      height={24}
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <nav className={styles.navigation} aria-label="Навігація в підвалі">
            <ul className={styles.navigationList} role="list">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <Link className={styles.navigationLink} href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles.credits}>
          <p className={styles.copy}>© 2027 Щоденці. Усі права захищені.</p>
        </div>
      </Container>
    </footer>
  );
}
