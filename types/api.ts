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
