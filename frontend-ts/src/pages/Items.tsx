import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../state/DataContext';
import { ItemsListSkeleton, PaginationSkeleton } from '../components/LoadingSkeleton';

export function Items() {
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
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Items (Regular List)</h2>
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-amber-800">
                  Performance Info
                </h3>
                <div className="mt-2 text-sm text-amber-700">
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
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Items (Regular List)</h2>
        
        {/* Performance Info */}
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-amber-800">
                Performance Info
              </h3>
              <div className="mt-2 text-sm text-amber-700">
                <p>Rendering {items.length} items in {renderTime.toFixed(2)}ms</p>
                <p className="mt-1">Regular rendering - all items are in the DOM</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Items List */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
            <h3 className="text-sm font-medium text-gray-900">
              Items List ({items.length} items)
            </h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            <ul className="divide-y divide-gray-200">
              {items.map((item, index) => (
                <li key={item.id} className="hover:bg-gray-50 transition-colors duration-150">
                  <Link 
                    to={`/items/${item.id}`}
                    className="block px-6 py-4"
                    aria-label={`View details for ${item.name}`}
                  >
                    <div className="flex items-center justify-between">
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
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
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