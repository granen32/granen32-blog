'use client';

import { forwardRef } from 'react';

import { ColorVariant, CommonSize } from '@/constant/ui/common';
import { cn } from '@/utils/cn';

interface ProgressBarProps {
  value: number;
  max?: number;
  size?: CommonSize;
  variant?: ColorVariant;
  showLabel?: boolean;
  showPercentage?: boolean;
  label?: string;
  className?: string;
  id?: string;
  animated?: boolean;
  striped?: boolean;
}

const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    {
      value,
      max = 100,
      size = CommonSize.MEDIUM,
      variant = ColorVariant.PRIMARY,
      showLabel = false,
      showPercentage = false,
      label,
      className,
      id,
      animated = false,
      striped = false,
    },
    ref
  ) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    const sizeClasses = {
      [CommonSize.SMALL]: 'h-2',
      [CommonSize.MEDIUM]: 'h-3',
      [CommonSize.LARGE]: 'h-4',
    };

    const variantClasses = {
      [ColorVariant.PRIMARY]: 'bg-blue-600',
      [ColorVariant.SECONDARY]: 'bg-purple-600',
      [ColorVariant.SUCCESS]: 'bg-green-600',
      [ColorVariant.WARNING]: 'bg-yellow-600',
      [ColorVariant.ERROR]: 'bg-red-600',
      [ColorVariant.INFO]: 'bg-blue-500',
    };

    const currentSize =
      sizeClasses[size as keyof typeof sizeClasses] ||
      sizeClasses[CommonSize.MEDIUM];
    const currentVariant =
      variantClasses[variant] || variantClasses[ColorVariant.PRIMARY];

    return (
      <div className={cn('w-full', className)}>
        {(showLabel || label) && (
          <div className='flex justify-between items-center mb-2'>
            <label htmlFor={id} className='text-sm font-medium text-primary '>
              {label || 'Progress'}
            </label>
            {showPercentage && (
              <span className='text-sm text-gray-500 '>
                {Math.round(percentage)}%
              </span>
            )}
          </div>
        )}

        <div
          ref={ref}
          id={id}
          role='progressbar'
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-label={label || 'Progress bar'}
          className={cn(
            'w-full bg-gray-200  rounded-full overflow-hidden',
            currentSize
          )}
        >
          <div
            className={cn(
              'h-full transition-all duration-300 ease-in-out rounded-full',
              currentVariant,
              animated && 'animate-pulse',
              striped && 'bg-stripes'
            )}
            style={{
              width: `${percentage}%`,
              backgroundImage: striped
                ? 'linear-gradient(45deg, rgba(255,255,255,.15) 25%, transparent 25%, transparent 50%, rgba(255,255,255,.15) 50%, rgba(255,255,255,.15) 75%, transparent 75%, transparent)'
                : undefined,
              backgroundSize: striped ? '1rem 1rem' : undefined,
            }}
          />
        </div>

        {showPercentage && !showLabel && !label && (
          <div className='text-right mt-1'>
            <span className='text-sm text-gray-500 '>
              {Math.round(percentage)}%
            </span>
          </div>
        )}
      </div>
    );
  }
);

ProgressBar.displayName = 'ProgressBar';

export default ProgressBar;
