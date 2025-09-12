'use client';

import React, { forwardRef, useState } from 'react';

import { ColorVariant, CommonSize } from '@/constant/ui/common';
import { cn } from '@/utils/cn';

interface ToggleProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  size?: CommonSize;
  variant?: ColorVariant;
  label?: string;
  helperText?: string;
  className?: string;
  id?: string;
}

const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      checked,
      defaultChecked = false,
      onChange,
      disabled = false,
      size = CommonSize.MEDIUM,
      variant = ColorVariant.PRIMARY,
      label,
      helperText,
      className,
      id,
    },
    ref
  ) => {
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const isControlled = checked !== undefined;
    const currentChecked = isControlled ? checked : internalChecked;

    const handleToggle = () => {
      if (disabled) return;

      const newChecked = !currentChecked;

      if (!isControlled) {
        setInternalChecked(newChecked);
      }

      onChange?.(newChecked);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleToggle();
      }
    };

    const sizeClasses = {
      [CommonSize.SMALL]: {
        container: 'w-8 h-4',
        thumb: 'w-3 h-3',
        translate: 'translate-x-4',
      },
      [CommonSize.MEDIUM]: {
        container: 'w-11 h-6',
        thumb: 'w-5 h-5',
        translate: 'translate-x-5',
      },
      [CommonSize.LARGE]: {
        container: 'w-14 h-7',
        thumb: 'w-6 h-6',
        translate: 'translate-x-7',
      },
    };

    const variantClasses = {
      [ColorVariant.PRIMARY]: {
        checked: 'bg-blue-600',
        unchecked: 'bg-gray-200 ',
        thumb: 'bg-white',
      },
      [ColorVariant.SUCCESS]: {
        checked: 'bg-green-600',
        unchecked: 'bg-gray-200 ',
        thumb: 'bg-white',
      },
      [ColorVariant.WARNING]: {
        checked: 'bg-yellow-600',
        unchecked: 'bg-gray-200 ',
        thumb: 'bg-white',
      },
      [ColorVariant.ERROR]: {
        checked: 'bg-red-600',
        unchecked: 'bg-gray-200 ',
        thumb: 'bg-white',
      },
    };

    const currentSize =
      sizeClasses[size as keyof typeof sizeClasses] ||
      sizeClasses[CommonSize.MEDIUM];
    const currentVariant =
      variantClasses[variant as keyof typeof variantClasses] ||
      variantClasses[ColorVariant.PRIMARY];

    return (
      <div className={cn('flex flex-col gap-1', className)}>
        {label && (
          <label htmlFor={id} className="text-sm font-medium text-primary ">
            {label}
          </label>
        )}

        <button
          ref={ref}
          id={id}
          type="button"
          role="switch"
          aria-checked={currentChecked}
          aria-label={label || 'Toggle'}
          disabled={disabled}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          className={cn(
            'relative inline-flex items-center rounded-full transition-colors duration-200 ease-in-out',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
            currentSize.container,
            currentChecked ? currentVariant.checked : currentVariant.unchecked,
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        >
          <span
            className={cn(
              'inline-block rounded-full shadow-lg transform transition-transform duration-200 ease-in-out',
              currentSize.thumb,
              currentVariant.thumb,
              currentChecked ? currentSize.translate : 'translate-x-0.5'
            )}
          />
        </button>

        {helperText && <p className="text-xs text-gray-500 ">{helperText}</p>}
      </div>
    );
  }
);

Toggle.displayName = 'Toggle';

export default Toggle;
