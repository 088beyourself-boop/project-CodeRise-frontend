'use client';

import styles from './RegistrationForm.module.css';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useId } from 'react';
import { AxiosApiError, RegisterRequest } from '@/types/api';
import { register } from '@/lib/api/auth';
import { useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/lib/store/authStore';
import { ErrorMessage, Field, Form, Formik, FormikHelpers } from 'formik';
import { RegisterFormSchema } from '@/lib/validation/authSchemas';
import { showErrorToast } from '@/lib/utils/toast';
import { Spinner } from '@/components/common/Spinner/Spinner';

interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
}

const initialValues: RegisterFormValues = {
  name: '',
  email: '',
  password: '',
};

export function RegistrationForm() {
  const fieldId = useId();

  const router = useRouter();
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  const handleSubmit = async (
    values: RegisterFormValues,
    actions: FormikHelpers<RegisterFormValues>,
  ) => {
    try {
      const formValues: RegisterRequest = values;
      const res = await register(formValues);
      setUser(res);
      queryClient.setQueryData(['me'], res);
      actions.resetForm();
      router.push('/profile');
    } catch (error) {
      const apiError = error as AxiosApiError;
      const errorStatus = apiError.response?.status;

      if (errorStatus === 409) {
        showErrorToast('Ця електронна пошта вже зареєстрована.');
        return;
      } else if (errorStatus === 502) {
        showErrorToast('Сервер тимчасово недоступний. Спробуйте пізніше.');
        return;
      }
      showErrorToast('Сталася помилка. Спробуйте ще раз.');
      return;
    }
  };

  return (
    <>
      <div className={styles.wrapper}>
        <h1 className={styles.title}>Реєстрація</h1>
        <p className={styles.text}>Покращуємо своє життя разом!</p>
        <Formik
          initialValues={initialValues}
          validationSchema={RegisterFormSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className={styles.form}>
              <label htmlFor={`${fieldId}-name`} className={styles.label}>
                Імʼя та Прізвище*
              </label>
              <Field
                type="text"
                name="name"
                placeholder="Ваше імʼя та прізвище"
                id={`${fieldId}-name`}
                className={styles.input}
              />
              <ErrorMessage
                name="name"
                component="span"
                className={styles.error}
              />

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
                <span>
                  {isSubmitting ? 'Реєстрація...' : 'Зареєструватись'}
                </span>
              </button>
            </Form>
          )}
        </Formik>
        <p className={styles.bottomText}>
          Вже є аккаунт?{' '}
          <Link className={styles.link} href="/auth/login">
            Авторизуватись
          </Link>
        </p>
      </div>
    </>
  );
}
