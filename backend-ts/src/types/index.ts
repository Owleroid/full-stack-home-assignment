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

// Express error handler with status
export interface AppError extends Error {
  status?: number;
}
