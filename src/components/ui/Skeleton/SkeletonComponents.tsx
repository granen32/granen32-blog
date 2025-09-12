import React from 'react';

import { Skeleton } from './Skeleton';

import { cn } from '@/utils/cn';

// 카드 스켈레톤
export interface SkeletonCardProps {
  className?: string;
  showImage?: boolean;
  showTitle?: boolean;
  showDescription?: boolean;
  showActions?: boolean;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({
  className,
  showImage = true,
  showTitle = true,
  showDescription = true,
  showActions = true,
}) => {
  return (
    <div className={cn('p-4 border border-gray-200 rounded-lg', className)}>
      {showImage && (
        <Skeleton className="w-full h-48 mb-4" variant="rectangular" />
      )}
      {showTitle && <Skeleton className="w-3/4 h-6 mb-2" variant="text" />}
      {showDescription && (
        <div className="space-y-2 mb-4">
          <Skeleton className="w-full h-4" variant="text" />
          <Skeleton className="w-5/6 h-4" variant="text" />
          <Skeleton className="w-4/6 h-4" variant="text" />
        </div>
      )}
      {showActions && (
        <div className="flex gap-2">
          <Skeleton className="w-20 h-8" variant="rectangular" />
          <Skeleton className="w-16 h-8" variant="rectangular" />
        </div>
      )}
    </div>
  );
};

// 아바타 스켈레톤
export interface SkeletonAvatarProps {
  size?: 'SMALL' | 'MEDIUM' | 'LARGE';
  className?: string;
}

export const SkeletonAvatar: React.FC<SkeletonAvatarProps> = ({
  size = 'MEDIUM',
  className,
}) => {
  const sizeClasses = {
    SMALL: 'w-8 h-8',
    MEDIUM: 'w-12 h-12',
    LARGE: 'w-16 h-16',
  };

  return (
    <Skeleton
      className={cn(sizeClasses[size as keyof typeof sizeClasses], className)}
      variant="circular"
    />
  );
};

// 텍스트 스켈레톤
export interface SkeletonTextProps {
  lines?: number;
  className?: string;
  lastLineWidth?: string;
}

export const SkeletonText: React.FC<SkeletonTextProps> = ({
  lines = 3,
  className,
  lastLineWidth = 'w-3/4',
}) => {
  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          className={index === lines - 1 ? lastLineWidth : 'w-full'}
          variant="text"
        />
      ))}
    </div>
  );
};

// 테이블 스켈레톤
export interface SkeletonTableProps {
  rows?: number;
  columns?: number;
  className?: string;
}

export const SkeletonTable: React.FC<SkeletonTableProps> = ({
  rows = 5,
  columns = 4,
  className,
}) => {
  return (
    <div className={cn('w-full', className)}>
      {/* 헤더 */}
      <div className="flex gap-4 mb-4">
        {Array.from({ length: columns }).map((_, index) => (
          <Skeleton key={index} className="flex-1 h-6" variant="text" />
        ))}
      </div>
      {/* 행들 */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex gap-4 mb-2">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton key={colIndex} className="flex-1 h-4" variant="text" />
          ))}
        </div>
      ))}
    </div>
  );
};

// 이미지 그리드 스켈레톤
export interface SkeletonImageGridProps {
  rows?: number;
  columns?: number;
  className?: string;
}

export const SkeletonImageGrid: React.FC<SkeletonImageGridProps> = ({
  rows = 2,
  columns = 3,
  className,
}) => {
  return (
    <div
      className={cn('grid gap-4', className)}
      style={{
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
      }}
    >
      {Array.from({ length: rows * columns }).map((_, index) => (
        <Skeleton
          key={index}
          className="w-full aspect-square"
          variant="rectangular"
        />
      ))}
    </div>
  );
};

// 리스트 스켈레톤
export interface SkeletonListProps {
  items?: number;
  className?: string;
  showAvatar?: boolean;
}

export const SkeletonList: React.FC<SkeletonListProps> = ({
  items = 5,
  className,
  showAvatar = true,
}) => {
  return (
    <div className={cn('space-y-4', className)}>
      {Array.from({ length: items }).map((_, index) => (
        <div key={index} className="flex items-center gap-3">
          {showAvatar && <SkeletonAvatar size="SMALL" />}
          <div className="flex-1 space-y-2">
            <Skeleton className="w-1/3 h-4" variant="text" />
            <Skeleton className="w-2/3 h-3" variant="text" />
          </div>
        </div>
      ))}
    </div>
  );
};
