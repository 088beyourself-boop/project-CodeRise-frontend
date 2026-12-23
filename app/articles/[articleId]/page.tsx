import { Suspense } from 'react';
import type { Metadata } from 'next';
import {
  ArticleDetails,
  type ArticleItem,
} from '../../../components/article/ArticleDetails/ArticleDetails';

interface ArticlePageProps {
  params: Promise<{ articleId: string }>;
}

const FALLBACK_ARTICLES: Record<string, ArticleItem> = {
  '1': {
    id: '1',
    title: 'Як сформувати звичку ранкового підйому',
    author: 'Анастасія Олійник',
    publishedAt: '22.07.2025',
    image: 'https://placehold.co/640x400/png?text=Morning+Routine',
    paragraphs: [
      'Ранковий підйом стає легшим тоді, коли вечірня підготовка не потребує зайвих рішень зранку.',
    ],
  },
};

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { articleId } = await params;
  const article = FALLBACK_ARTICLES[articleId];

  const title = article
    ? `${article.title} — Історія`
    : `Історія #${articleId}`;
  const description =
    article?.paragraphs[0] ??
    'Детальний перегляд історії та корисних матеріалів.';
  const imageUrl =
    article?.image ?? 'https://placehold.co/1200x630/png?text=Article';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      images: [
        {
          url: imageUrl,
          alt: title,
        },
      ],
    },
  };
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ articleId: string }>;
}) {
  const { articleId } = await params;
  void articleId;

  return <ArticleDetails />;
}

export default function ArticlePage({ params }: ArticlePageProps) {
  return (
    <Suspense fallback={<ArticleDetails />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}
