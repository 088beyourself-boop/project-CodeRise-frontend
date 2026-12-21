import { AxiosError } from 'axios';

export type ApiError = {
  message: string;
};

export type PaginatedResponse<T> = {
  data: T[];
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
};

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
};

export type ArticleId = string;

export type User = {
  _id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  articlesAmount?: number;
  savedArticles?: ArticleId[];
  createdAt: string;
  updatedAt: string;
};

export type AxiosApiError = AxiosError<{ error: string }>;

export type LoginRequest = {
  email: string;
  password: string;
};
