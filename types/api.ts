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

export type AxiosApiError = AxiosError<{ message: string }>;

export type LoginRequest = {
  email: string;
  password: string;
};

export type CheckSessionRequest = {
  success: boolean;
};
