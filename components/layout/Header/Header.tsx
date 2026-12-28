'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Container } from '@/components/common/Container/Container';
import { Logo } from '@/components/common/Logo/Logo';
import type { User } from '@/types';
import styles from './Header.module.css';
import ConfirmModal from '@/components/common/ConfirmModal/ConfirmModal';
import { logoutRequest } from '@/lib/api/auth';
import { useAuthStore } from '@/lib/store/authStore';
import { isAxiosError } from 'axios';
import { showSuccessToast } from '@/lib/utils/toast';

const navigation = [
  { href: '/', label: 'Головна' },
  { href: '/articles', label: 'Статті' },
  { href: '/authors', label: 'Щоденці' },
] as const;

function LogoutIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4.55384 21.1497C4.09384 21.1497 3.695 20.9808 3.35734 20.643C3.0195 20.3053 2.85059 19.9065 2.85059 19.4465V4.55398C2.85059 4.09231 3.0195 3.69206 3.35734 3.35323C3.695 3.01423 4.09384 2.84473 4.55384 2.84473H11.1593C11.3997 2.84473 11.6017 2.92814 11.7653 3.09498C11.929 3.26198 12.0108 3.46606 12.0108 3.70723C12.0108 3.94856 11.929 4.15006 11.7653 4.31173C11.6017 4.47323 11.3997 4.55398 11.1593 4.55398H4.55384V19.4465H11.1593C11.3997 19.4465 11.6017 19.5287 11.7653 19.6932C11.929 19.8577 12.0108 20.0608 12.0108 20.3025C12.0108 20.5441 11.929 20.7457 11.7653 20.9072C11.6017 21.0689 11.3997 21.1497 11.1593 21.1497H4.55384ZM17.8918 12.852H9.81584C9.5755 12.852 9.3735 12.7696 9.20984 12.605C9.04617 12.4405 8.96434 12.2374 8.96434 11.9957C8.96434 11.7542 9.04617 11.5526 9.20984 11.391C9.3735 11.2293 9.5755 11.1485 9.81584 11.1485H17.8418L15.9186 9.22523C15.7486 9.05439 15.6678 8.85431 15.6761 8.62498C15.6844 8.39548 15.7736 8.19673 15.9436 8.02873C16.1134 7.85689 16.3158 7.77198 16.5508 7.77398C16.7857 7.77598 16.9894 7.86189 17.1621 8.03173L20.5588 11.4285C20.7247 11.5998 20.8076 11.7991 20.8076 12.0262C20.8076 12.2534 20.7247 12.452 20.5588 12.622L17.1871 15.9937C17.0204 16.1636 16.8223 16.2453 16.5928 16.239C16.3632 16.2326 16.1602 16.1446 15.9838 15.9747C15.8203 15.8047 15.7375 15.6019 15.7353 15.3662C15.7332 15.1304 15.8193 14.9271 15.9936 14.7562L17.8918 12.852Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Avatar({ user }: { user: User }) {
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);

  if (!user.avatarUrl || user.avatarUrl === failedAvatarUrl) {
    return (
      <span className={styles.avatar} aria-hidden="true">
        {(user.name || 'user').charAt(0).toUpperCase()}
      </span>
    );
  }

  return (
    <Image
      src={user.avatarUrl}
      alt=""
      width={32}
      height={32}
      className={styles.avatar}
      onError={() => setFailedAvatarUrl(user.avatarUrl ?? null)}
    />
  );
}

type UserBarProps = {
  user: User;
  isLoggingOut: boolean;
  onLogout: () => void;
};

function UserBar({ user, isLoggingOut, onLogout }: UserBarProps) {
  return (
    <div className={styles.userBar}>
      <div className={styles.user}>
        <Avatar user={user} />
        <span className={styles.userName} title={user.name}>
          {user.name || 'user'}
        </span>
      </div>

      <button
        type="button"
        className={styles.logoutBtn}
        aria-label="Вийти"
        disabled={isLoggingOut}
        onClick={onLogout}
      >
        <LogoutIcon />
      </button>
    </div>
  );
}

export function Header() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const queryClient = useQueryClient();
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const isAuthInitialized = useAuthStore((state) => state.isAuthInitialized);
  const clearIsAuthenticated = useAuthStore(
    (state) => state.clearIsAuthenticated,
  );

  const {
    mutate: logout,
    isPending: isLoggingOut,
    isError: isLogoutError,
    reset: resetLogout,
  } = useMutation({
    mutationFn: logoutRequest,
    onSuccess: () => {
      setIsLogoutOpen(false);
      setMenuOpen(false);
      queryClient.clear();
      clearIsAuthenticated();
      router.push('/auth/login');
      showSuccessToast('Ви вийшли з акаунта');
    },
    onError: (error) => {
      const status = isAxiosError(error) ? error.response?.status : undefined;

      if (
        status === 401 &&
        (isAxiosError(error) ? error.response?.data?.code : undefined) ===
          'SESSION_INVALID'
      ) {
        setIsLogoutOpen(false);
        setMenuOpen(false);
        queryClient.clear();
        clearIsAuthenticated();
        router.push('/auth/login');
      }
    },
  });

  const closeMenu = () => setMenuOpen(false);
  const handleLogout = () => {
    resetLogout();
    setIsLogoutOpen(true);
  };

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <header className={styles.header}>
      <Container className={styles.container}>
        <Logo />

        <div className={styles.btnsTablet}>
          {user && (
            <Link href="/new-article" className={styles.createHistoryBtn}>
              Опублікувати статтю
            </Link>
          )}

          <button
            type="button"
            className={styles.burgerBtn}
            aria-label={isMenuOpen ? 'Закрити меню' : 'Відкрити меню'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 6h18M3 12h18M3 18h18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className={styles.desktopMenu}>
          <nav className={styles.navigation} aria-label="Основна навігація">
            {navigation.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
            {user && <Link href="/profile">Мій Профіль</Link>}
          </nav>

          {user ? (
            <div className={styles.btnsLaptop}>
              <Link href="/new-article" className={styles.signUpBtn}>
                Опублікувати статтю
              </Link>
              <UserBar
                user={user}
                isLoggingOut={isLoggingOut}
                onLogout={handleLogout}
              />
            </div>
          ) : isAuthInitialized ? (
            <div className={styles.btnsLaptop}>
              <Link href="/auth/login" className={styles.logInBtn}>
                Вхід
              </Link>
              <Link href="/auth/register" className={styles.signUpBtn}>
                Реєстрація
              </Link>
            </div>
          ) : null}
        </div>

        <div
          id="mobile-menu"
          className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ''}`}
        >
          <div className={styles.mobileMenuTop}>
            <Logo onClick={closeMenu} />
            <button
              type="button"
              className={styles.burgerBtn}
              aria-label="Закрити меню"
              onClick={closeMenu}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 5l14 14M19 5L5 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav aria-label="Мобільна навігація">
            <ul className={styles.mobileLinks}>
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} onClick={closeMenu}>
                    {label}
                  </Link>
                </li>
              ))}
              {user && (
                <li>
                  <Link href="/profile" onClick={closeMenu}>
                    Мій Профіль
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          {user ? (
            <div className={styles.mobileActions}>
              <Link
                href="/new-article"
                className={styles.signUpBtn}
                onClick={closeMenu}
              >
                Опублікувати статтю
              </Link>
              <UserBar
                user={user}
                isLoggingOut={isLoggingOut}
                onLogout={handleLogout}
              />
            </div>
          ) : isAuthInitialized ? (
            <div className={styles.mobileActions}>
              <Link
                href="/auth/login"
                className={styles.logInBtn}
                onClick={closeMenu}
              >
                Вхід
              </Link>
              <Link
                href="/auth/register"
                className={styles.signUpBtn}
                onClick={closeMenu}
              >
                Реєстрація
              </Link>
            </div>
          ) : null}
        </div>
      </Container>
      {isLogoutOpen && (
        <ConfirmModal
          title="Ви точно хочете вийти?"
          text="Ми будемо сумувати за вами!"
          confirmButtonText="Вийти"
          cancelButtonText="Відмінити"
          errorText={
            isLogoutError ? 'Не вдалося вийти. Спробуйте ще раз' : undefined
          }
          isLoading={isLoggingOut}
          onConfirm={() => logout()}
          onCancel={() => setIsLogoutOpen(false)}
        />
      )}
    </header>
  );
}
