'use client';

import { GridLayoutProps } from '@/types/layout/types';
import { cn } from '@/utils/cn';

const GridLayout = ({
  children,
  cols,
  rows,
  areas,
  flow = 'row',
  autoCols = 'auto',
  autoRows = 'auto',
  items,
  spacing = 'md',
  gap,
  padding,
  margin,
  className,
}: GridLayoutProps) => {
  const getFlowClass = (flow: string) => {
    const flowMap = {
      row: 'grid-flow-row',
      col: 'grid-flow-col',
      dense: 'grid-flow-dense',
      'row-dense': 'grid-flow-row-dense',
      'col-dense': 'grid-flow-col-dense',
    };
    return flowMap[flow as keyof typeof flowMap] || 'grid-flow-row';
  };

  const getAutoColsClass = (autoCols: string) => {
    const autoColsMap = {
      auto: 'auto-cols-auto',
      min: 'auto-cols-min',
      max: 'auto-cols-max',
      fr: 'auto-cols-fr',
    };
    return (
      autoColsMap[autoCols as keyof typeof autoColsMap] || 'auto-cols-auto'
    );
  };

  const getAutoRowsClass = (autoRows: string) => {
    const autoRowsMap = {
      auto: 'auto-rows-auto',
      min: 'auto-rows-min',
      max: 'auto-rows-max',
      fr: 'auto-rows-fr',
    };
    return (
      autoRowsMap[autoRows as keyof typeof autoRowsMap] || 'auto-rows-auto'
    );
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

  const getGridTemplateStyle = () => {
    const style: React.CSSProperties = {};

    if (cols !== undefined) {
      if (typeof cols === 'number') {
        style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
      } else {
        style.gridTemplateColumns = cols;
      }
    }

    if (rows !== undefined) {
      if (typeof rows === 'number') {
        style.gridTemplateRows = `repeat(${rows}, minmax(0, 1fr))`;
      } else {
        style.gridTemplateRows = rows;
      }
    }

    if (areas) {
      style.gridTemplateAreas = areas;
    }

    return style;
  };

  const baseClasses = 'grid';
  const flowClass = getFlowClass(flow);
  const autoColsClass = getAutoColsClass(autoCols);
  const autoRowsClass = getAutoRowsClass(autoRows);
  const spacingClass = gap === undefined ? getSpacingClass(spacing) : '';

  const gridClasses = cn(
    baseClasses,
    flowClass,
    autoColsClass,
    autoRowsClass,
    spacingClass,
    className
  );

  const inlineStyles = {
    ...getGapStyle(),
    ...getPaddingStyle(),
    ...getMarginStyle(),
    ...getGridTemplateStyle(),
  };

  // items가 지정된 경우 children을 제한
  const childrenArray = Array.isArray(children) ? children : [children];
  const limitedChildren = items ? childrenArray.slice(0, items) : children;

  return (
    <div className={gridClasses} style={inlineStyles}>
      {limitedChildren}
    </div>
  );
};

export default GridLayout;
