import { PagePlaceholder } from '@/components/common/PagePlaceholder/PagePlaceholder';
import { ProtectedRoute } from '@/components/auth/AuthProvider/AuthProvider';

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <PagePlaceholder
        title="Мої статті"
        description="Сторінка підготовлена для командної реалізації власних статей."
      />
    </ProtectedRoute>
  );
}
