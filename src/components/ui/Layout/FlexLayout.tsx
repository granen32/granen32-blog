'use client';

import {
  FlexAlign,
  FlexDirection,
  FlexJustify,
  FlexLayoutProps,
  FlexWrap,
} from '@/types/layout/types';
import { cn } from '@/utils/cn';

const FlexLayout = ({
  children,
  direction = 'row',
  wrap = 'nowrap',
  align = 'stretch',
  justify = 'start',
  items,
  spacing = 'md',
  gap,
  padding,
  margin,
  className,
}: FlexLayoutProps) => {
  const getDirectionClass = (dir: FlexDirection) => {
    const directionMap = {
      row: 'flex-row',
      column: 'flex-col',
      'row-reverse': 'flex-row-reverse',
      'column-reverse': 'flex-col-reverse',
    };
    return directionMap[dir];
  };

  const getWrapClass = (wrap: FlexWrap) => {
    const wrapMap = {
      nowrap: 'flex-nowrap',
      wrap: 'flex-wrap',
      'wrap-reverse': 'flex-wrap-reverse',
    };
    return wrapMap[wrap];
  };

  const getAlignClass = (align: FlexAlign) => {
    const alignMap = {
      start: 'items-start',
      end: 'items-end',
      center: 'items-center',
      baseline: 'items-baseline',
      stretch: 'items-stretch',
    };
    return alignMap[align];
  };

  const getJustifyClass = (justify: FlexJustify) => {
    const justifyMap = {
      start: 'justify-start',
      end: 'justify-end',
      center: 'justify-center',
      between: 'justify-between',
      around: 'justify-around',
      evenly: 'justify-evenly',
    };
    return justifyMap[justify];
  };

  const getSpacingClass = (spacing: string) => {
    const spacingMap = {
      none: 'gap-0',
      xs: 'gap-1',
      sm: 'gap-2',
      md: 'gap-4',
      lg: 'gap-6',
      xl: 'gap-8',
    };
    return spacingMap[spacing as keyof typeof spacingMap] || 'gap-4';
  };

  const getGapStyle = () => {
    if (gap !== undefined) {
      if (typeof gap === 'number') {
        return { gap: `${gap * 0.25}rem` }; // 4px 단위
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

  const baseClasses = 'flex';
  const directionClass = getDirectionClass(direction);
  const wrapClass = getWrapClass(wrap);
  const alignClass = getAlignClass(align);
  const justifyClass = getJustifyClass(justify);
  const spacingClass = gap === undefined ? getSpacingClass(spacing) : '';

  const flexClasses = cn(
    baseClasses,
    directionClass,
    wrapClass,
    alignClass,
    justifyClass,
    spacingClass,
    className
  );

  const inlineStyles = {
    ...getGapStyle(),
    ...getPaddingStyle(),
    ...getMarginStyle(),
  };

  // items가 지정된 경우 children을 제한
  const childrenArray = Array.isArray(children) ? children : [children];
  const limitedChildren = items ? childrenArray.slice(0, items) : children;

  return (
    <div className={flexClasses} style={inlineStyles}>
      {limitedChildren}
    </div>
  );
};

export default FlexLayout;
