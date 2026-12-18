# Щоденці — Frontend

Frontend командного проєкту **CodeRise** для платформи «Щоденці».

## Технології

- Next.js, React і TypeScript;
- App Router;
- CSS Modules і modern-normalize;
- TanStack Query та Axios;
- Zustand;
- Formik і Yup;
- ESLint і Prettier.

## Структура

```text
app/                 # сторінки та маршрути App Router
├── api/             # Proxy Route Handlers
components/
├── providers/       # глобальні React-провайдери
lib/
├── api/             # клієнтський і серверний API-модулі
└── store/           # Zustand stores
types/               # спільні TypeScript-типи
public/              # статичні файли
```

`lib/api/clientApi.ts` використовується у Client Components. `lib/api/serverApi.ts` використовується у Server Components і передає cookies із серверного запиту. Proxy Route Handlers потрібно створювати лише в `app/api/**/route.ts` у межах відповідних функціональних завдань.

Підготовлені маршрути:

- `/`;
- `/auth/[authType]` (`/auth/login` і `/auth/register`);
- `/articles`;
- `/articles/[articleId]`;
- `/authors`;
- `/authors/[authorId]`;
- `/profile`;
- `/new-article`.

Сторінки є архітектурними заготовками. Повну верстку та прикладну функціональність реалізують відповідальні учасники команди.

## Встановлення та запуск

```bash
npm ci
cp .env.example .env.local
npm run dev
```

За поточним налаштуванням Frontend запускається на `http://localhost:3001`.

Команди:

```bash
npm run dev          # локальний сервер
npm run lint         # перевірка ESLint
npm run typecheck    # перевірка TypeScript
npm run format       # форматування Prettier
npm run format:check # перевірка Prettier
npm run build        # production-збірка
npm start            # запуск production-збірки
```

## Змінні оточення

| Змінна                | Призначення                               |
| --------------------- | ----------------------------------------- |
| `NEXT_PUBLIC_API_URL` | Базова адреса Backend API разом із `/api` |

Реальні значення та секрети не повинні зберігатися в репозиторії.

## Vercel

Після створення окремого Frontend-репозиторію його корінь можна підключити до Vercel як Next.js-проєкт. Для production і preview потрібно налаштувати `NEXT_PUBLIC_API_URL`.

## Git і Pull Request

1. Оновіть `main` і створіть окрему гілку для завдання.
2. Не працюйте безпосередньо в `main`.
3. Перед Pull Request виконайте lint, typecheck, format check і build.
4. Дочекайтеся Code Review перед merge.
5. Зберігайте власні посилання на Pull Request у локальному файлі `pullRequests.txt`, по одному посиланню в рядку.

`pullRequests.txt` доданий до `.gitignore` і не повинен потрапляти до commit.
