'use client';

import styles from './LoginForm.module.css';

import Link from 'next/link';
import { useId } from 'react';
import { AxiosApiError, LoginRequest } from '@/types/api';
import { login } from '@/lib/api/auth';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/lib/store/authStore';
import { ErrorMessage, Field, Form, Formik, FormikHelpers } from 'formik';
import { showErrorToast } from '@/lib/utils/toast';
import { Spinner } from '@/components/common/Spinner/Spinner';
import { loginFormSchema } from '@/lib/validation/authSchemas';

interface LoginFormValues {
  email: string;
  password: string;
}

const initialValues: LoginFormValues = {
  email: '',
  password: '',
};

export function LoginForm() {
  const fieldId = useId();

  const router = useRouter();
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  const handleSubmit = async (
    values: LoginFormValues,
    actions: FormikHelpers<LoginFormValues>,
  ) => {
    try {
      const formValues: LoginRequest = values;
      const res = await login(formValues);
      setUser(res);
      queryClient.setQueryData(['me'], res);
      actions.resetForm();
      router.push('/profile');
    } catch (error) {
      const apiError = error as AxiosApiError;
      const errorStatus = apiError.response?.status;
      if (errorStatus === 401) {
        showErrorToast('Невірна пошта або пароль.');
        return;
      } else if (errorStatus === 502) {
        showErrorToast('Сервер тимчасово недоступний. Спробуйте пізніше.');
        return;
      }
      showErrorToast('Сталася помилка. Спробуйте ще раз.');
    }
  };

  return (
    <>
      <div className={styles.wrapper}>
        <h1 className={styles.title}>Вхід</h1>
        <p className={styles.text}>Раді знову бачити ефективну людину!</p>
        <Formik
          initialValues={initialValues}
          validationSchema={loginFormSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className={styles.form}>
              <label htmlFor={`${fieldId}-email`} className={styles.label}>
                Пошта*
              </label>
              <Field
                type="email"
                name="email"
                placeholder="hello@podorozhnyky.ua"
                id={`${fieldId}-email`}
                className={styles.input}
              />
              <ErrorMessage
                name="email"
                component="span"
                className={styles.error}
              />

              <label htmlFor={`${fieldId}-password`} className={styles.label}>
                Пароль*
              </label>
              <Field
                type="password"
                name="password"
                placeholder="********"
                id={`${fieldId}-password`}
                className={styles.input}
              />
              <ErrorMessage
                name="password"
                component="span"
                className={styles.error}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className={styles.btn}
              >
                {isSubmitting && <Spinner />}
                <span>{isSubmitting ? 'Входимо...' : 'Увійти'}</span>
              </button>
            </Form>
          )}
        </Formik>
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
