import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { DataContextType, Item, PaginatedResponse } from '../types';

const DataContext = createContext<DataContextType | undefined>(undefined);

interface DataProviderProps {
  children: ReactNode;
}

export function DataProvider({ children }: DataProviderProps) {
  const [items, setItems] = useState<Item[]>([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchItems = useCallback(async (page: number = 1) => {
    const res = await fetch(`http://localhost:5000/api/items?limit=1000&page=${page}`);
    const json = await res.json() as PaginatedResponse<Item>;
    setItems(json.data);
    setTotal(json.total);
    setCurrentPage(json.page);
    setTotalPages(json.totalPages);
  }, []);

  return (
    <DataContext.Provider value={{ items, total, currentPage, totalPages, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};