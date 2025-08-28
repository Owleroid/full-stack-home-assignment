import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FixedSizeList as List } from 'react-window';
import { useData } from '../state/DataContext';
import { Item } from '../types';
import { ItemsListSkeleton, PaginationSkeleton } from '../components/LoadingSkeleton';

const ItemRow = ({ index, style, data }: { index: number; style: React.CSSProperties; data: Item[] }) => {
  const item = data[index];
  return (
    <div 
      style={{
        ...style,
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        borderBottom: '1px solid #e5e7eb',
        backgroundColor: index % 2 === 0 ? '#f9fafb' : '#ffffff'
      }}
      className="hover:bg-gray-50 transition-colors duration-150"
    >
      <Link 
        to={`/items/${item.id}`}
        className="flex items-center justify-between w-full py-4"
        aria-label={`View details for ${item.name}`}
      >
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-900 w-8">
            {index + 1}.
          </span>
          <div>
            <p className="text-sm font-medium text-gray-900">{item.name}</p>
            <p className="text-sm text-gray-500">{item.category}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-primary-600">
            ${item.price.toLocaleString()}
          </p>
        </div>
      </Link>
    </div>
  );
};

export function ItemsVirtualized() {
  const { items, currentPage, totalPages, fetchItems } = useData();
  const [renderTime, setRenderTime] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const loadItems = async () => {
      try {
        setIsLoading(true);
        const startTime = performance.now();
        await fetchItems(1);
        if (isActive) {
          const endTime = performance.now();
          setRenderTime(endTime - startTime);
          setIsLoading(false);
        }
      } catch (error) {
        if (isActive) {
          console.error(error);
          setIsLoading(false);
        }
      }
    };

    loadItems();

    return () => {
      isActive = false;
    };
  }, [fetchItems]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Items (Virtualized List)</h2>
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">
                  Performance Info
                </h3>
                <div className="mt-2 text-sm text-green-700">
                  <p>Loading items...</p>
                </div>
              </div>
            </div>
          </div>
          <ItemsListSkeleton />
          <PaginationSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Items (Virtualized List)</h2>
        
        {/* Performance Info */}
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-green-800">
                Performance Info
              </h3>
              <div className="mt-2 text-sm text-green-700">
                <p>Rendering {items.length} items in {renderTime.toFixed(2)}ms</p>
                <p className="mt-1">Virtualization ensures smooth scrolling even with large datasets</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Virtualized List */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
            <h3 className="text-sm font-medium text-gray-900">
              Virtualized List ({items.length} items)
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Only visible items are rendered for optimal performance
            </p>
          </div>
          
          <div className="h-96">
            <List
              height={384}
              width="100%"
              itemCount={items.length}
              itemSize={72}
              itemData={items}
              className="scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
            >
              {ItemRow}
            </List>
          </div>
        </div>
        
        {/* Pagination */}
        <div className="flex items-center justify-between pt-6">
          <div className="flex items-center space-x-2 text-sm text-gray-700">
            <span>Page {currentPage} of {totalPages}</span>
            <span className="text-gray-400">•</span>
            <span>{items.length} items shown</span>
          </div>
          
          <div className="flex space-x-2">
            <button 
              onClick={() => fetchItems(currentPage - 1)}
              disabled={currentPage === 1}
              className="btn-secondary"
              aria-label="Go to previous page"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </button>
            <button 
              onClick={() => fetchItems(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="btn-secondary"
              aria-label="Go to next page"
            >
              Next
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
