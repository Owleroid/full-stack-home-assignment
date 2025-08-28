import React from 'react';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => (
  <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
);

export const ItemSkeleton: React.FC = () => (
  <div className="flex items-center space-x-4 p-4 border-b border-gray-200">
    <Skeleton className="h-4 w-32" />
    <Skeleton className="h-4 w-20" />
    <Skeleton className="h-4 w-16" />
  </div>
);

export const ItemsListSkeleton: React.FC = () => (
  <div className="space-y-2">
    {Array.from({ length: 10 }).map((_, index) => (
      <ItemSkeleton key={index} />
    ))}
  </div>
);

export const PaginationSkeleton: React.FC = () => (
  <div className="flex justify-center items-center space-x-4 py-4">
    <Skeleton className="h-10 w-20" />
    <Skeleton className="h-6 w-32" />
    <Skeleton className="h-10 w-20" />
  </div>
);
