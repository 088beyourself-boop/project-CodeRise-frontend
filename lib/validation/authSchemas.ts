import * as Yup from 'yup';

export const RegisterFormSchema = Yup.object({
  name: Yup.string()
    .trim()
    .max(32, 'Імʼя та прізвище не можуть перевищувати 32 символи')
    .required('Вкажіть імʼя та прізвище'),

  email: Yup.string()
    .trim()
    .email('Введіть коректну електронну пошту')
    .max(64, 'Електронна пошта не може перевищувати 64 символи')
    .required('Введіть електронну пошту'),

  password: Yup.string()
    .min(8, 'Пароль має містити щонайменше 8 символів')
    .max(128, 'Пароль не може перевищувати 128 символів')
    .required('Введіть пароль'),
});

export const loginFormSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email('Введіть коректну електронну пошту')
    .max(64, 'Електронна пошта не може перевищувати 64 символи')
    .required('Введіть електронну пошту'),

  password: Yup.string()
    .min(8, 'Пароль має містити щонайменше 8 символів')
    .max(128, 'Пароль не може перевищувати 128 символів')
    .required('Введіть пароль'),
});
