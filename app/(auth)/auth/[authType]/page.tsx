import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LoginForm } from '@/components/auth/LoginForm/LoginForm';
import { RegistrationForm } from '@/components/auth/RegistrationForm/RegistrationForm';

const authPages = {
  login: {
    title: 'Вхід',
    description: 'Сторінка підготовлена для командної реалізації форми входу.',
  },
  register: {
    title: 'Реєстрація',
    description:
      'Сторінка підготовлена для командної реалізації форми реєстрації.',
  },
} as const;

type AuthType = keyof typeof authPages;

type AuthPageProps = {
  params: Promise<{
    authType: string;
  }>;
};

export function generateStaticParams() {
  return (Object.keys(authPages) as AuthType[]).map((authType) => ({
    authType,
  }));
}

export async function generateMetadata({
  params,
}: AuthPageProps): Promise<Metadata> {
  const { authType } = await params;

  if (!(authType in authPages)) {
    return {};
  }

  const page = authPages[authType as AuthType];

  return {
    title: page.title,
    description: page.description,
  };
}

async function AuthContent({ params }: AuthPageProps) {
  const { authType } = await params;

  if (!(authType in authPages)) {
    notFound();
  }

  return authType === 'register' ? <RegistrationForm /> : <LoginForm />;
}

export default function AuthPage({ params }: AuthPageProps) {
  return (
    <Suspense fallback={null}>
      <AuthContent params={params} />
    </Suspense>
  );
}
