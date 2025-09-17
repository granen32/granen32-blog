import React, { createContext, ReactNode, useContext, useState } from 'react';

import { Skeleton } from '@/components/ui/Skeleton';
import { cn } from '@/utils/cn';

// 로딩 상태를 관리하는 컨텍스트
interface LoadingContextType {
  loadingStates: Record<string, boolean>;
  setLoading: (key: string, isLoading: boolean) => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

// 로딩 상태를 관리하는 프로바이더
export interface LoadingProviderProps {
  children: ReactNode;
}

export const LoadingProvider = ({ children }: LoadingProviderProps) => {
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>(
    {}
  );

  const setLoading = React.useCallback((key: string, isLoading: boolean) => {
    setLoadingStates(prev => ({
      ...prev,
      [key]: isLoading,
    }));
  }, []);

  return (
    <LoadingContext.Provider value={{ loadingStates, setLoading }}>
      {children}
    </LoadingContext.Provider>
  );
};

// 로딩 상태를 사용하는 훅
export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
};

// 개별 섹션을 위한 로딩 래퍼
export interface SectionLoaderProps {
  sectionKey: string;
  children: ReactNode;
  skeleton?: ReactNode;
  className?: string;
  fallback?: ReactNode;
}

export const SectionLoader = ({
  sectionKey,
  children,
  skeleton,
  className,
  fallback,
}: SectionLoaderProps) => {
  const { loadingStates } = useLoading();
  const isLoading = loadingStates[sectionKey] || false;

  if (isLoading) {
    return (
      <div className={cn('animate-pulse', className)}>
        {skeleton || fallback || <Skeleton className='w-full h-32' />}
      </div>
    );
  }

  return <>{children}</>;
};

SectionLoader.displayName = 'SectionLoader';
