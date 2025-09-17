import React, { useEffect, useState } from 'react';

import { Skeleton } from '@/components/ui/Skeleton';
import { cn } from '@/utils/cn';

export interface AsyncWrapperProps {
  children: React.ReactNode;
  skeleton?: React.ReactNode;
  className?: string;
  delay?: number; // 로딩 지연 시간 (ms)
  minLoadingTime?: number; // 최소 로딩 시간 (ms)
}

export const AsyncWrapper = ({
  children,
  skeleton,
  className,
  delay = 0,
  minLoadingTime = 0,
}: AsyncWrapperProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    const timer = setTimeout(() => {
      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, minLoadingTime - elapsedTime);

      setTimeout(() => {
        setIsLoading(false);
      }, remainingTime);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay, minLoadingTime, startTime]);

  if (isLoading) {
    return (
      <div className={cn('animate-pulse', className)}>
        {skeleton || <Skeleton className='w-full h-32' />}
      </div>
    );
  }

  return <>{children}</>;
};

AsyncWrapper.displayName = 'AsyncWrapper';
