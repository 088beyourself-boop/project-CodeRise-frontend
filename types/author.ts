import type { PaginatedResponse } from './api';

export type Author = {
  _id: string;
  name: string;
  avatarUrl: string | null;
  articlesAmount: number;
};

export type AuthorsParams = {
  page?: number;
  perPage?: number;
};

export type AuthorsResponse = PaginatedResponse<Author> & {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};
