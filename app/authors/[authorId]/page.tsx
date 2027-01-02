import { Suspense } from 'react';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { AuthorProfile } from '@/components/authors/AuthorProfile/AuthorProfile';
import { Container } from '@/components/common/Container/Container';
import { Spinner } from '@/components/common/Spinner/Spinner';
import { getBackendApiUrl } from '@/lib/api/backendUrl';
import type { AuthorProfileResponse } from '@/types';
import styles from './AuthorPage.module.css';

type AuthorPageProps = {
  params: Promise<{ authorId: string }>;
};

export async function generateMetadata({
  params,
}: AuthorPageProps): Promise<Metadata> {
  const { authorId } = await params;
  const url = `${getBackendApiUrl()}/users/${encodeURIComponent(authorId)}?perPage=1`;
  const response = await fetch(url, { cache: 'no-store' }).catch(() => null);

  if (response?.status === 400 || response?.status === 404) {
    return { title: 'Автора не знайдено' };
  }

  const profile: AuthorProfileResponse | null = response?.ok
    ? await response.json().catch(() => null)
    : null;

  if (!profile) return { title: 'Профіль автора' };

  const { name } = profile.user;

  return {
    title: name,
    description: `${name} — автор «Щоденців». Читайте статті про корисні звички та особистий досвід.`,
  };
}

async function AuthorContent({ params }: AuthorPageProps) {
  await connection();
  const { authorId } = await params;

  return <AuthorProfile authorId={authorId} />;
}

export default function AuthorPage({ params }: AuthorPageProps) {
  return (
    <div className={styles.page}>
      <Container>
        <Suspense fallback={<Spinner />}>
          <AuthorContent params={params} />
        </Suspense>
      </Container>
    </div>
  );
}
