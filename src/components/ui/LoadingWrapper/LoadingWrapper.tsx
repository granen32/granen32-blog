import React from 'react';

import { Skeleton } from '../Skeleton';

import { cn } from '@/utils/cn';

export interface LoadingWrapperProps {
  isLoading: boolean;
  children: React.ReactNode;
  skeleton?: React.ReactNode;
  className?: string;
  fallback?: React.ReactNode;
}

export const LoadingWrapper: React.FC<LoadingWrapperProps> = ({
  isLoading,
  children,
  skeleton,
  className,
  fallback,
}) => {
  if (isLoading) {
    return (
      <div className={cn('animate-pulse', className)}>
        {skeleton || fallback || <Skeleton className="w-full h-32" />}
      </div>
    );
  }

  return <>{children}</>;
};

LoadingWrapper.displayName = 'LoadingWrapper';
