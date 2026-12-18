'use client';

import { PagePlaceholder } from '@/components/common/PagePlaceholder/PagePlaceholder';

export default function ErrorPage() {
  return (
    <PagePlaceholder
      title="Сталася помилка"
      description="Не вдалося завантажити сторінку. Спробуйте ще раз пізніше."
    />
  );
}
