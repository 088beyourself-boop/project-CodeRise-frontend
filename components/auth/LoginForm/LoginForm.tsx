'use client';

import styles from './LoginForm.module.css';
import Link from 'next/link';
import { useState } from 'react';
import { AxiosApiError, LoginRequest } from '@/types/api';
import { login } from '@/lib/api/auth';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/lib/store/authStore';

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState('');
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  const handleSubmit = async (formData: FormData) => {
    try {
      const formValues = Object.fromEntries(formData) as LoginRequest;
      const res = await login(formValues);

      if (res) {
        setUser(res);
        queryClient.setQueryData(['me'], res);
        router.push('/profile');
      } else {
        setError('Invalid email or password');
      }
    } catch (error) {
      setError(
        (error as AxiosApiError).response?.data?.error ??
          (error as AxiosApiError).message ??
          'Oops... some error',
      );
    }
  };

  return (
    <>
      <div className={styles.wrapper}>
        <h1 className={styles.title}>Вхід</h1>
        <p className={styles.text}>Раді знову бачити ефективну людину!</p>
        <form className={styles.form} action={handleSubmit}>
          <label className={styles.label}>
            Пошта*
            <input
              className={styles.input}
              type="email"
              name="email"
              placeholder="hello@podorozhnyky.ua"
              required
            />
          </label>
          <label className={styles.label}>
            Пароль*
            <input
              className={styles.input}
              type="password"
              name="password"
              placeholder="********"
              required
            />
          </label>
          <button className={styles.btn} type="submit">
            Увійти
          </button>
          {error && <p>{error}</p>}
        </form>
        <p className={styles.bottomText}>
          Немає аккаунту?{' '}
          <Link className={styles.link} href="/auth/register">
            Зареєструватись
          </Link>
        </p>
      </div>
    </>
  );
}
