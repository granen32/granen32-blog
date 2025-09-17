'use client';

import React from 'react';

import TableCell from './TableCell';
import { TableRowProps } from './types';

import { cn } from '@/utils/cn';

const TableRow = <T extends Record<string, unknown>>({
  record,
  columns,
  index,
  onRowClick,
  selectable = false,
  selected = false,
  onSelectionChange,
  rowClassName,
  cellClassName,
}: TableRowProps<T>) => {
  const handleRowClick = () => {
    onRowClick?.(record, index);
  };

  const handleSelectionChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    event.stopPropagation();
    onSelectionChange?.(event.target.checked);
  };

  const getRowClasses = () => {
    const baseClasses = 'hover:bg-gray-50 transition-colors';
    const clickableClasses = onRowClick ? 'cursor-pointer' : '';
    const selectedClasses = selected ? 'bg-blue-50' : '';

    let customClasses = '';
    if (typeof rowClassName === 'function') {
      customClasses = rowClassName(record, index);
    } else if (typeof rowClassName === 'string') {
      customClasses = rowClassName;
    }

    return cn(baseClasses, clickableClasses, selectedClasses, customClasses);
  };

  return (
    <tr className={getRowClasses()} onClick={handleRowClick}>
      {selectable && (
        <td className='px-4 py-3'>
          <input
            type='checkbox'
            checked={selected}
            onChange={handleSelectionChange}
            className='rounded border-gray-300 text-primary focus:ring-primary'
          />
        </td>
      )}
      {columns.map(column => (
        <TableCell
          key={String(column.key)}
          value={record[column.key]}
          record={record}
          column={column}
          index={index}
          className={cellClassName}
        />
      ))}
    </tr>
  );
};

export default TableRow;
