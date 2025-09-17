import { CommonSize } from '@/constant/ui/common';
import { cn } from '@/utils/cn';

export interface SpinnerProps {
  size?: CommonSize;
  className?: string;
}

const sizeClasses = {
  SMALL: 'w-4 h-4',
  MEDIUM: 'w-6 h-6',
  LARGE: 'w-8 h-8',
};

export const Spinner = ({ size, className }: SpinnerProps) => {
  return (
    <div
      className={cn(
        'animate-spin rounded-full border-2 border-gray-300 border-t-blue-600',
        sizeClasses[size as keyof typeof sizeClasses],
        className
      )}
      role='status'
      aria-label='Loading'
    >
      <span className='sr-only'>Loading...</span>
    </div>
  );
};

Spinner.displayName = 'Spinner';
