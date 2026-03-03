'use client';

import { BaseLayoutProps } from '@/types/layout/types';
import { cn } from '@/utils/cn';

interface ContainerProps extends BaseLayoutProps {
  maxWidth?:
    | 'sm'
    | 'md'
    | 'lg'
    | 'xl'
    | '2xl'
    | '4xl'
    | '5xl'
    | '6xl'
    | '7xl'
    | 'full';
  center?: boolean;
  fluid?: boolean;
}

const Container = ({
  children,
  maxWidth = 'xl',
  center = true,
  fluid = false,
  gap,
  padding,
  margin,
  className,
}: ContainerProps) => {
  const getMaxWidthClasses = (maxWidth: string) => {
    const maxWidthMap = {
      sm: 'max-w-sm',
      md: 'max-w-md',
      lg: 'max-w-lg',
      xl: 'max-w-xl',
      '2xl': 'max-w-2xl',
      '4xl': 'max-w-4xl',
      '5xl': 'max-w-5xl',
      '6xl': 'max-w-6xl',
      '7xl': 'max-w-7xl',
      full: 'max-w-full',
    };
    return maxWidthMap[maxWidth as keyof typeof maxWidthMap] || maxWidthMap.xl;
  };

  const getGapStyle = () => {
    if (gap !== undefined) {
      if (typeof gap === 'number') {
        return { gap: `${gap * 0.25}rem` };
      }
      return { gap };
    }
    return {};
  };

  const getPaddingStyle = () => {
    if (padding !== undefined) {
      if (typeof padding === 'number') {
        return { padding: `${padding * 0.25}rem` };
      }
      return { padding };
    }
    return {};
  };

  const getMarginStyle = () => {
    if (margin !== undefined) {
      if (typeof margin === 'number') {
        return { margin: `${margin * 0.25}rem` };
      }
      return { margin };
    }
    return {};
  };

  const baseClasses = 'w-full';
  const maxWidthClasses = fluid ? '' : getMaxWidthClasses(maxWidth);
  const centerClasses = center ? 'mx-auto' : '';

  const containerClasses = cn(
    baseClasses,
    maxWidthClasses,
    centerClasses,
    className
  );

  const inlineStyles = {
    ...getGapStyle(),
    ...getPaddingStyle(),
    ...getMarginStyle(),
  };

  return (
    <div className={containerClasses} style={inlineStyles}>
      {children}
    </div>
  );
};

export default Container;
