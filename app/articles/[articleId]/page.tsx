import { cache, Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleDetailsClient } from '../../../components/article/ArticleDetails/ArticleDetailsClient';
import type { ArticleItem } from '../../../components/article/ArticleDetails/ArticleDetails';
import { ArticleLoadError } from '@/components/article/ArticleDetails/ArticleLoadError';

import { getBackendApiUrl } from '../../../lib/api/backendUrl';

interface ArticlePageProps {
  params: Promise<{ articleId: string }>;
}

interface RawArticleDoc {
  _id?: unknown;
  id?: unknown;
  title?: unknown;
  img?: unknown;
  image?: unknown;
  article?: unknown;
  paragraphs?: unknown;
  date?: unknown;
  publishedAt?: unknown;
  createdAt?: unknown;
  author?: unknown;
  ownerId?: unknown;
  category?: unknown;
  rate?: unknown;
  stats?: unknown;
  isSaved?: unknown;
}

// const API_BASE_URL =
//   process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api';

const FALLBACK_ARTICLE_IMAGE = 'https://placehold.co/640x400/png?text=Article';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function toIdString(value: unknown): string {
  if (typeof value === 'string') {
    return value;
  }
  if (isRecord(value)) {
    if (typeof value.$oid === 'string') {
      return value.$oid;
    }
    if (typeof value._id === 'string') {
      return value._id;
    }
    if (typeof value.id === 'string') {
      return value.id;
    }
  }
  return '';
}

function splitParagraphs(rawText: string): string[] {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  if (!normalized) {
    return [];
  }

  const byBlankLines = normalized
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (byBlankLines.length > 1) {
    return byBlankLines;
  }

  return normalized
    .split('\n')
    .map((part) => part.trim())
    .filter(Boolean);
}

function resolveAuthor(raw: RawArticleDoc): string {
  if (typeof raw.author === 'string' && raw.author.trim()) {
    return raw.author.trim();
  }
  if (isRecord(raw.author)) {
    const name = raw.author.name ?? raw.author.fullName ?? raw.author.username;
    if (typeof name === 'string' && name.trim()) {
      return name.trim();
    }
  }
  if (isRecord(raw.ownerId)) {
    const name =
      raw.ownerId.name ?? raw.ownerId.fullName ?? raw.ownerId.username;
    if (typeof name === 'string' && name.trim()) {
      return name.trim();
    }
  }
  return 'Автор';
}

function resolveCategory(raw: RawArticleDoc): string | undefined {
  if (typeof raw.category === 'string' && raw.category.trim()) {
    return raw.category.trim();
  }
  if (isRecord(raw.category)) {
    const name = raw.category.name ?? raw.category.title;
    if (typeof name === 'string' && name.trim()) {
      return name.trim();
    }
  }
  return undefined;
}

function normalizeArticle(input: unknown, fallbackId = ''): ArticleItem | null {
  if (!isRecord(input)) {
    return null;
  }

  const raw = input as RawArticleDoc;
  const id = toIdString(raw._id ?? raw.id) || fallbackId;
  const title =
    typeof raw.title === 'string' && raw.title.trim()
      ? raw.title.trim()
      : 'Без назви';

  const rawImage = raw.img ?? raw.image;
  const image =
    typeof rawImage === 'string' && rawImage.trim()
      ? rawImage.trim()
      : FALLBACK_ARTICLE_IMAGE;

  let paragraphs: string[] = [];
  if (Array.isArray(raw.paragraphs)) {
    paragraphs = raw.paragraphs
      .map((item) => (typeof item === 'string' ? item.trim() : ''))
      .filter(Boolean);
  } else if (typeof raw.article === 'string') {
    paragraphs = splitParagraphs(raw.article);
  }

  const rawDate = raw.date ?? raw.publishedAt ?? raw.createdAt;
  const publishedAt =
    typeof rawDate === 'string' && rawDate.trim() ? rawDate.trim() : '';

  const rawStats = raw.stats ?? raw.rate;
  const stats =
    typeof rawStats === 'number'
      ? String(rawStats)
      : typeof rawStats === 'string' && rawStats.trim()
        ? rawStats.trim()
        : undefined;

  return {
    id,
    title,
    author: resolveAuthor(raw),
    publishedAt,
    image,
    paragraphs,
    category: resolveCategory(raw),
    stats,
    isSaved: Boolean(raw.isSaved),
  };
}

function unwrapArticlePayload(payload: unknown): unknown {
  if (Array.isArray(payload)) {
    return payload[0] ?? null;
  }

  if (!isRecord(payload)) {
    return null;
  }

  // Якщо сам payload уже схожий на документ статті
  if ('_id' in payload || 'title' in payload || 'article' in payload) {
    return payload;
  }

  const candidates = [
    payload.article,
    payload.item,
    payload.result,
    payload.payload,
    payload.data,
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate)) {
      if (candidate[0]) {
        return candidate[0];
      }
      continue;
    }

    if (isRecord(candidate)) {
      if ('article' in candidate && isRecord(candidate.article)) {
        return candidate.article;
      }
      if ('data' in candidate && isRecord(candidate.data)) {
        return candidate.data;
      }
      return candidate;
    }
  }

  return null;
}

function unwrapListPayload(payload: unknown): unknown[] {
  if (Array.isArray(payload)) {
    return payload;
  }
  if (!isRecord(payload)) {
    return [];
  }
  if (Array.isArray(payload.articles)) {
    return payload.articles;
  }
  if (Array.isArray(payload.items)) {
    return payload.items;
  }
  if (isRecord(payload.data)) {
    if (Array.isArray(payload.data.articles)) {
      return payload.data.articles;
    }
    if (Array.isArray(payload.data.items)) {
      return payload.data.items;
    }
  }
  if (Array.isArray(payload.data)) {
    return payload.data;
  }
  return [];
}

const getArticle = cache(
  async (
    articleId: string,
  ): Promise<{
    article: ArticleItem | null;
    error?: string;
  }> => {
    const baseUrl = getBackendApiUrl();
    const url = `${baseUrl}/articles/${encodeURIComponent(articleId)}`;

    const response = await fetch(url, { cache: 'no-store' }).catch(() => null);
    if (!response) {
      return {
        article: null,
        error: 'Не вдалося зв’язатися із сервером. Спробуйте ще раз.',
      };
    }

    if (response.status === 400 || response.status === 404)
      return { article: null };
    if (!response.ok) {
      return {
        article: null,
        error:
          response.status >= 500
            ? 'Сервер тимчасово недоступний. Спробуйте пізніше.'
            : 'Не вдалося завантажити статтю. Спробуйте ще раз.',
      };
    }

    const data = await response.json().catch(() => null);
    const article = normalizeArticle(unwrapArticlePayload(data), articleId);
    return article
      ? { article }
      : {
          article: null,
          error: 'Не вдалося завантажити статтю. Спробуйте ще раз.',
        };
  },
);

async function getRecommended(articleId: string): Promise<{
  articles: ArticleItem[];
  error?: string;
}> {
  const baseUrl = getBackendApiUrl();
  const url = `${baseUrl}/articles/${encodeURIComponent(articleId)}/recommended`;

  try {
    const response = await fetch(url, { cache: 'no-store' });

    if (!response.ok) {
      throw new Error('Recommended articles request failed');
    }

    const data = await response.json();
    const articles = unwrapListPayload(data)
      .map((item) => normalizeArticle(item))
      .filter((item): item is ArticleItem => Boolean(item?.id));
    return { articles };
  } catch {
    return {
      articles: [],
      error: 'Не вдалося завантажити рекомендовані статті. Спробуйте ще раз.',
    };
  }
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { articleId } = await params;
  const { article, error } = await getArticle(articleId);

  if (error) {
    return { title: 'Не вдалося завантажити статтю', description: error };
  }

  if (!article) {
    return {
      title: 'Статтю не знайдено',
      description: 'Запитану статтю не знайдено.',
    };
  }

  const title = `${article.title} — Історія`;
  const description =
    article.paragraphs[0] ??
    'Детальний перегляд історії та корисних матеріалів.';
  const imageUrl = article.image || FALLBACK_ARTICLE_IMAGE;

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
  const { article, error } = await getArticle(articleId);

  if (error) return <ArticleLoadError message={error} />;

  if (!article) {
    notFound();
  }

  const recommendedArticles = await getRecommended(articleId);

  return (
    <ArticleDetailsClient
      article={article}
      recommendedArticles={recommendedArticles.articles}
      recommendedError={recommendedArticles.error}
    />
  );
}

export default function ArticlePage({ params }: ArticlePageProps) {
  return (
    <Suspense fallback={<div>Завантаження статті...</div>}>
      <ArticleContent params={params} />
    </Suspense>
  );
}
