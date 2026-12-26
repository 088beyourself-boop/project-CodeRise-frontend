'use client';

import { useEffect } from 'react';
import { PagePlaceholder } from '@/components/common/PagePlaceholder/PagePlaceholder';
import { showErrorToast } from '@/lib/utils/toast';

export function ArticleLoadError({ message }: { message: string }) {
  useEffect(() => {
    showErrorToast(message);
  }, [message]);

  return (
    <PagePlaceholder
      title="Не вдалося завантажити статтю"
      description={message}
    />
  );
}
