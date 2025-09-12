'use client';

import { ReactNode, Suspense } from 'react';

import {
  Skeleton,
  SkeletonAvatar,
  SkeletonCard,
  SkeletonImageGrid,
  SkeletonList,
  SkeletonTable,
  SkeletonText,
} from '@/components/ui/Skeleton';
import { cn } from '@/utils/cn';

// SuspenseSkeleton의 타입 정의
export type SuspenseSkeletonType =
  | 'card'
  | 'avatar'
  | 'text'
  | 'table'
  | 'imageGrid'
  | 'list'
  | 'custom';

// SuspenseSkeleton Props
export interface SuspenseSkeletonProps {
  type?: SuspenseSkeletonType;
  children: ReactNode;
  fallback?: ReactNode;
  className?: string;
  // 각 타입별 옵션들
  cardOptions?: {
    showImage?: boolean;
    showTitle?: boolean;
    showDescription?: boolean;
    showActions?: boolean;
  };
  avatarOptions?: {
    size?: 'SMALL' | 'MEDIUM' | 'LARGE';
  };
  textOptions?: {
    lines?: number;
    lastLineWidth?: string;
  };
  tableOptions?: {
    rows?: number;
    columns?: number;
  };
  imageGridOptions?: {
    rows?: number;
    columns?: number;
  };
  listOptions?: {
    items?: number;
    showAvatar?: boolean;
  };
}

// 기본 스켈레톤 렌더러
const renderSkeleton = (
  type: SuspenseSkeletonType,
  options: Record<string, unknown> = {},
  className?: string
) => {
  const commonProps = className ? { className } : {};

  switch (type) {
    case 'card':
      return <SkeletonCard {...commonProps} {...options} />;
    case 'avatar':
      return <SkeletonAvatar {...commonProps} {...options} />;
    case 'text':
      return <SkeletonText {...commonProps} {...options} />;
    case 'table':
      return <SkeletonTable {...commonProps} {...options} />;
    case 'imageGrid':
      return <SkeletonImageGrid {...commonProps} {...options} />;
    case 'list':
      return <SkeletonList {...commonProps} {...options} />;
    case 'custom':
      return (
        <div className={cn('animate-pulse', className)}>
          <div className="bg-gray-200  rounded h-4 w-full mb-2" />
          <div className="bg-gray-200  rounded h-4 w-3/4 mb-2" />
          <div className="bg-gray-200  rounded h-4 w-1/2" />
        </div>
      );
    default:
      return <Skeleton {...(className && { className })} />;
  }
};

// SuspenseSkeleton 메인 컴포넌트
export const SuspenseSkeleton: React.FC<SuspenseSkeletonProps> = ({
  type = 'custom',
  children,
  fallback,
  className,
  cardOptions,
  avatarOptions,
  textOptions,
  tableOptions,
  imageGridOptions,
  listOptions,
}) => {
  // 타입별 옵션 매핑
  const getOptions = () => {
    switch (type) {
      case 'card':
        return cardOptions || {};
      case 'avatar':
        return avatarOptions || {};
      case 'text':
        return textOptions || {};
      case 'table':
        return tableOptions || {};
      case 'imageGrid':
        return imageGridOptions || {};
      case 'list':
        return listOptions || {};
      default:
        return {};
    }
  };

  // 기본 fallback 생성
  const defaultFallback =
    fallback || renderSkeleton(type, getOptions(), className);

  return <Suspense fallback={defaultFallback}>{children}</Suspense>;
};

// 편의를 위한 개별 컴포넌트들
export const SuspenseCard: React.FC<
  Omit<SuspenseSkeletonProps, 'type'>
> = props => <SuspenseSkeleton type="card" {...props} />;

export const SuspenseAvatar: React.FC<
  Omit<SuspenseSkeletonProps, 'type'>
> = props => <SuspenseSkeleton type="avatar" {...props} />;

export const SuspenseText: React.FC<
  Omit<SuspenseSkeletonProps, 'type'>
> = props => <SuspenseSkeleton type="text" {...props} />;

export const SuspenseTable: React.FC<
  Omit<SuspenseSkeletonProps, 'type'>
> = props => <SuspenseSkeleton type="table" {...props} />;

export const SuspenseImageGrid: React.FC<
  Omit<SuspenseSkeletonProps, 'type'>
> = props => <SuspenseSkeleton type="imageGrid" {...props} />;

export const SuspenseList: React.FC<
  Omit<SuspenseSkeletonProps, 'type'>
> = props => <SuspenseSkeleton type="list" {...props} />;

// 에러 바운더리와 함께 사용할 수 있는 컴포넌트
export interface SuspenseWithErrorBoundaryProps extends SuspenseSkeletonProps {
  errorFallback?: ReactNode;
  onError?: (error: Error, errorInfo: Record<string, unknown>) => void;
}

export const SuspenseWithErrorBoundary: React.FC<
  SuspenseWithErrorBoundaryProps
> = ({ children, errorFallback, onError, ...suspenseProps }) => {
  return <SuspenseSkeleton {...suspenseProps}>{children}</SuspenseSkeleton>;
};

SuspenseSkeleton.displayName = 'SuspenseSkeleton';
