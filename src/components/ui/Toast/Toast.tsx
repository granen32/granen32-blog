'use client';

import { useEffect } from 'react';

import ToastIcon from './ToastIcon';
import { ToastProps } from './types';

import { cn } from '@/utils/cn';

const Toast = ({
  id,
  type = 'default',
  title,
  message,
  duration = 5000,
  showCloseButton = true,
  showIcon = true,
  onClose,
  className,
}: ToastProps) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose?.(id);
      }, duration);

      return () => clearTimeout(timer);
    }
    return undefined;
  }, [duration, id, onClose]);

  const getToastStyles = (): string => {
    const baseStyles =
      'relative flex items-start gap-3 p-4 rounded-lg shadow-lg border transition-all duration-300 ease-in-out transform';

    const typeStyles = {
      success: 'bg-bg-success border-success text-success',
      error: 'bg-bg-danger border-danger text-danger',
      warning: 'bg-bg-warning border-warning text-warning',
      info: 'bg-bg-info border-info text-info',
      default: 'bg-bg-primary border-border-primary text-primary',
    };

    return cn(baseStyles, typeStyles[type], className);
  };

  const getIconStyles = () => {
    const typeStyles = {
      success: 'text-success',
      error: 'text-danger',
      warning: 'text-warning',
      info: 'text-info',
      default: 'text-primary',
    };

    return typeStyles[type];
  };

  const handleClose = () => {
    onClose?.(id);
  };

  return (
    <div className={getToastStyles()}>
      {showIcon && (
        <div className='flex-shrink-0 mt-0.5'>
          <ToastIcon type={type} className={getIconStyles()} />
        </div>
      )}

      <div className='flex-1 min-w-0'>
        {title && <h4 className='text-body-md font-semibold mb-1'>{title}</h4>}
        <p className='text-body-sm leading-5'>{message}</p>
      </div>

      {showCloseButton && (
        <button
          onClick={handleClose}
          className='flex-shrink-0 ml-2 p-1 rounded-md hover:bg-transparent-12 transition-colors duration-200'
          aria-label='Close toast'
        >
          <svg
            className='w-4 h-4'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M6 18L18 6M6 6l12 12'
            />
          </svg>
        </button>
      )}
    </div>
  );
};

export default Toast;
