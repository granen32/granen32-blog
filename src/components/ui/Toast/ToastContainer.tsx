'use client';

import Toast from './Toast';
import { ToastContainerProps, ToastProps } from './types';

import { cn } from '@/utils/cn';

const ToastContainer = ({
  toasts,
  position = 'top-right',
  maxToasts = 5,
  className,
}: ToastContainerProps & { toasts: ToastProps[] }) => {
  const getPositionStyles = () => {
    const positionStyles = {
      'top-left': 'top-4 left-4',
      'top-center': 'top-4 left-1/2 transform -translate-x-1/2',
      'top-right': 'top-4 right-4',
      'bottom-left': 'bottom-4 left-4',
      'bottom-center': 'bottom-4 left-1/2 transform -translate-x-1/2',
      'bottom-right': 'bottom-4 right-4',
    };

    return positionStyles[position];
  };

  const visibleToasts = toasts.slice(0, maxToasts);

  if (visibleToasts.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        'fixed z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none',
        getPositionStyles(),
        className
      )}
    >
      {visibleToasts.map(toast => (
        <div
          key={toast.id}
          className='pointer-events-auto animate-in slide-in-from-right-full duration-300'
        >
          <Toast {...toast} />
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
