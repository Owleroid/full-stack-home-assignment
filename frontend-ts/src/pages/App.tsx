import { Route, Routes, Link, useLocation } from 'react-router-dom';
import { Items } from './Items';
import { ItemsVirtualized } from './ItemsVirtualized';
import { ItemDetail } from './ItemDetail';
import { DataProvider } from '../state/DataContext';

export function App() {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <DataProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Navigation Header */}
        <nav className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-8">
                <h1 className="text-xl font-bold text-gray-900">
                  Items Manager
                </h1>
                <div className="flex space-x-1">
                  <Link
                    to="/"
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      isActive('/')
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                    }`}
                    aria-current={isActive('/') ? 'page' : undefined}
                  >
                    Regular List
                  </Link>
                  <Link
                    to="/virtualized"
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      isActive('/virtualized')
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                    }`}
                    aria-current={isActive('/virtualized') ? 'page' : undefined}
                  >
                    Virtualized List
                  </Link>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500">
                  Performance Testing
                </span>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Items />} />
            <Route path="/virtualized" element={<ItemsVirtualized />} />
            <Route path="/items/:id" element={<ItemDetail />} />
          </Routes>
        </main>
      </div>
    </DataProvider>
  );
}
