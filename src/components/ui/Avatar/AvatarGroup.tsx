'use client';

import { AvatarGroupProps, AvatarSize } from './types';

import { CommonSize } from '@/constant/ui/common';
import { cn } from '@/utils/cn';

const AvatarGroup = ({
  children,
  max = 5,
  size = CommonSize.MEDIUM as AvatarSize,
  variant = 'circle',
  spacing = -4,
  className,
}: AvatarGroupProps) => {
  const getSizeClasses = (size: AvatarSize) => {
    const sizeMap = {
      SMALL: 'w-8 h-8',
      MEDIUM: 'w-10 h-10',
      LARGE: 'w-12 h-12',
      XLARGE: 'w-16 h-16',
    };
    return sizeMap[size] || sizeMap.MEDIUM;
  };

  const getVariantClasses = (variant: string) => {
    const variantMap = {
      circle: 'rounded-full',
      square: 'rounded-none',
      rounded: 'rounded-lg',
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.circle;
  };

  const childrenArray = Array.isArray(children) ? children : [children];
  const visibleChildren = childrenArray.slice(0, max);
  const remainingCount = childrenArray.length - max;

  const sizeClasses = getSizeClasses(size);
  const variantClasses = getVariantClasses(variant);

  return (
    <div className={cn('flex items-center', className)}>
      {visibleChildren.map((child, index) => (
        <div
          key={index}
          className='relative'
          style={{
            zIndex: visibleChildren.length - index,
            marginLeft: index > 0 ? `${spacing * 0.25}rem` : undefined,
          }}
        >
          {child}
        </div>
      ))}

      {remainingCount > 0 && (
        <div
          className={cn(
            'relative flex items-center justify-center bg-bg-tertiary text-primary font-semibold border-2 border-white',
            sizeClasses,
            variantClasses
          )}
          style={{
            zIndex: 0,
            marginLeft: `${spacing * 0.25}rem`,
          }}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  );
};

export default AvatarGroup;
