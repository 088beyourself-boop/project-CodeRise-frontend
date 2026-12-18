import { notFound } from 'next/navigation';

import { PagePlaceholder } from '@/components/common/PagePlaceholder/PagePlaceholder';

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

export function generateStaticParams() {
  return Object.keys(authPages).map((authType) => ({ authType }));
}

type AuthPageProps = {
  params: Promise<{
    authType: string;
  }>;
};

export default async function AuthPage({ params }: AuthPageProps) {
  const { authType } = await params;

  if (!(authType in authPages)) {
    notFound();
  }

  const page = authPages[authType as keyof typeof authPages];

  return <PagePlaceholder title={page.title} description={page.description} />;
}
