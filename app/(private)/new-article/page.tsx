import { PagePlaceholder } from '@/components/common/PagePlaceholder/PagePlaceholder';
import { ProtectedRoute } from '@/components/auth/AuthProvider/AuthProvider';

export default function NewArticlePage() {
  return (
    <ProtectedRoute>
      <PagePlaceholder
        title="Створити нову статтю"
        description="Сторінка підготовлена для командної реалізації форми створення статті."
      />
    </ProtectedRoute>
  );
}
