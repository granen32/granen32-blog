'use client';

import React from 'react';

import { TableCellProps } from './types';

import { cn } from '@/utils/cn';

const TableCell = <T extends Record<string, unknown>>({
  value,
  record,
  column,
  index,
  className,
}: TableCellProps<T>) => {
  const getAlignmentClasses = (align?: string) => {
    const alignMap = {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    };
    return alignMap[align as keyof typeof alignMap] || alignMap.left;
  };

  const getCellClasses = () => {
    const baseClasses = 'px-4 py-3 text-gray-900';
    const alignmentClasses = getAlignmentClasses(column.cellAlign);

    let customClasses = '';
    if (typeof className === 'function') {
      customClasses = className(record, column, index);
    } else if (typeof className === 'string') {
      customClasses = className;
    }

    return cn(baseClasses, alignmentClasses, customClasses);
  };

  const renderContent = (): React.ReactNode => {
    if (column.render) {
      return column.render(value, record, index);
    }

    if (value === null || value === undefined) {
      return '-';
    }

    return String(value);
  };

  return <td className={getCellClasses()}>{renderContent()}</td>;
};

export default TableCell;
