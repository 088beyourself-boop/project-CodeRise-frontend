'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ConfirmModal from '@/components/common/ConfirmModal/ConfirmModal';

interface GuestSaveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GuestSaveModal({ isOpen, onClose }: GuestSaveModalProps) {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);

  if (!isOpen) {
    return null;
  }

  const navigateTo = (href: string) => {
    setIsNavigating(true);
    onClose();
    router.push(href);
  };

  return (
    <ConfirmModal
      title="Помилка під час збереження"
      text="Щоб зберегти статтю вам треба увійти, якщо ще немає облікового запису зареєструйтесь"
      confirmButtonText="Зареєструватись"
      cancelButtonText="Увійти"
      isLoading={isNavigating}
      onConfirm={() => navigateTo('/auth/register')}
      onCancel={() => navigateTo('/auth/login')}
    />
  );
}
