import { isAxiosError } from 'axios';
import { NextResponse } from 'next/server';
import { createServerApi } from '@/lib/api/serverApi';

type SavedArticleContext = {
  params: Promise<{ articleId: string }>;
};

async function forwardSavedArticle(
  method: 'post' | 'delete',
  { params }: SavedArticleContext,
) {
  try {
    const { articleId } = await params;
    const serverApi = await createServerApi();
    const response = await serverApi[method](
      `/users/saved/${encodeURIComponent(articleId)}`,
    );

    if (response.status === 204) return new NextResponse(null, { status: 204 });
    return NextResponse.json(response.data, { status: response.status });
  } catch (error) {
    const status = isAxiosError(error) ? error.response?.status : undefined;
    const backendMessage = isAxiosError(error)
      ? error.response?.data?.message
      : undefined;

    return NextResponse.json(
      {
        message:
          typeof backendMessage === 'string'
            ? backendMessage
            : status
              ? 'Не вдалося змінити збережені статті'
              : 'Не вдалося зв’язатися із сервером',
      },
      { status: status ?? 502 },
    );
  }
}

export async function POST(_request: Request, context: SavedArticleContext) {
  return forwardSavedArticle('post', context);
}

export async function DELETE(_request: Request, context: SavedArticleContext) {
  return forwardSavedArticle('delete', context);
}
