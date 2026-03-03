'use client';

import { useState } from 'react';

import { AvatarProps, AvatarSize, AvatarStatus, AvatarVariant } from './types';

import { CommonSize } from '@/constant/ui/common';
import { cn } from '@/utils/cn';

const Avatar = ({
  src,
  alt = 'Avatar',
  size = CommonSize.MEDIUM as AvatarSize,
  variant = 'circle',
  status,
  fallback,
  className,
  onClick,
  onError,
}: AvatarProps) => {
  const [imageError, setImageError] = useState(false);

  const getSizeClasses = (size: AvatarSize) => {
    const sizeMap = {
      SMALL: 'w-8 h-8 text-xs',
      MEDIUM: 'w-10 h-10 text-sm',
      LARGE: 'w-12 h-12 text-base',
      XLARGE: 'w-16 h-16 text-lg',
    };
    return sizeMap[size] || sizeMap.MEDIUM;
  };

  const getVariantClasses = (variant: AvatarVariant) => {
    const variantMap = {
      circle: 'rounded-full',
      square: 'rounded-none',
      rounded: 'rounded-lg',
    };
    return variantMap[variant] || variantMap.circle;
  };

  const getStatusClasses = (status: AvatarStatus) => {
    const statusMap = {
      online: 'bg-success',
      offline: 'bg-disabled',
      away: 'bg-warning',
      busy: 'bg-danger',
    };
    return statusMap[status] || '';
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleImageError = () => {
    setImageError(true);
    onError?.();
  };

  const sizeClasses = getSizeClasses(size);
  const variantClasses = getVariantClasses(variant);
  const statusClasses = getStatusClasses(status as AvatarStatus);

  const baseClasses =
    'relative inline-flex items-center justify-center overflow-hidden border border-border-primary bg-bg-tertiary text-primary font-semibold shadow-soft';
  const clickableClasses = onClick
    ? 'cursor-pointer hover:opacity-80 transition-opacity'
    : '';

  return (
    <div
      className={cn(
        baseClasses,
        sizeClasses,
        variantClasses,
        clickableClasses,
        className
      )}
      onClick={onClick}
    >
      {/* 이미지 */}
      {src && !imageError && (
        <img
          src={src}
          alt={alt}
          className={cn('w-full h-full object-cover', variantClasses)}
          onError={handleImageError}
        />
      )}

      {/* 폴백 (이미지 없거나 로드 실패 시) */}
      {(!src || imageError) && (
        <div className='flex h-full w-full items-center justify-center bg-gradient-to-br from-brand to-brand-strong text-white'>
          {fallback ? (
            <span className='font-semibold'>{getInitials(fallback)}</span>
          ) : (
            <svg
              className='w-1/2 h-1/2'
              fill='currentColor'
              viewBox='0 0 24 24'
            >
              <path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' />
            </svg>
          )}
        </div>
      )}

      {/* 상태 표시 */}
      {status && (
        <div
          className={cn(
            'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white',
            statusClasses
          )}
        />
      )}
    </div>
  );
};

export default Avatar;
