import type { PaginatedResponse } from './api';

export type Article = {
  _id: string;
  title: string;
  article: string;
  img: string;
  category: {
    _id: string;
    name: string;
  } | null;
  ownerId: {
    _id: string;
    name: string;
  } | null;
  rate: number;
  date: string;
};

export type ArticlesParams = {
  page?: number;
  perPage?: number;
  category?: string;
  type?: 'popular';
};

export type ArticlesResponse = PaginatedResponse<Article> & {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};
