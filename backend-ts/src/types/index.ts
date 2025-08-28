export interface Item {
  id: number;
  name: string;
  price: number;
  [key: string]: unknown;
}

export interface Stats {
  total: number;
  averagePrice: number;
}

export interface ErrorResponse {
  message: string;
  status?: number;
}

export interface AppError extends Error {
  status?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
