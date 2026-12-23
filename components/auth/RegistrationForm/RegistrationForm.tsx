'use client';

import styles from './RegistrationForm.module.css';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AxiosApiError, RegisterRequest } from '@/types/api';
import { register } from '@/lib/api/auth';
import { useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/lib/store/authStore';

export function RegistrationForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  const [error, setError] = useState('');

  const handleSubmit = async (formData: FormData) => {
    try {
      const formValues = Object.fromEntries(formData) as RegisterRequest;
      const res = await register(formValues);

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
        <h1 className={styles.title}>Реєстрація</h1>
        <p className={styles.text}>Покращуємо своє життя разом!</p>
        <form className={styles.form} action={handleSubmit}>
          <label className={styles.label}>
            Імʼя та Прізвище*
            <input
              className={styles.input}
              type="text"
              name="name"
              placeholder="Ваше імʼя та прізвище"
              required
            />
          </label>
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
            Зареєструватись
          </button>
        </form>
        <p className={styles.bottomText}>
          Вже є аккаунт?{' '}
          <Link className={styles.link} href="/auth/login">
            Авторизуватись
          </Link>
        </p>
        {error && <p>{error}</p>}
      </div>
    </>
  );
}
