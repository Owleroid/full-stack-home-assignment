export interface Item {
  id: string;
  name: string;
  category: string;
  price: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface DataContextType {
  items: Item[];
  total: number;
  currentPage: number;
  totalPages: number;
  fetchItems: (page?: number) => Promise<void>;
}
