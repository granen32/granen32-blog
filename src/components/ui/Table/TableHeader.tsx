'use client';

import { TableColumn, TableHeaderProps } from './types';

import { cn } from '@/utils/cn';

const TableHeader = <T extends Record<string, unknown>>({
  columns,
  sortable = false,
  onSort,
  className,
}: TableHeaderProps<T>) => {
  const getAlignmentClasses = (align?: string) => {
    const alignMap = {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    };
    return alignMap[align as keyof typeof alignMap] || alignMap.left;
  };

  const handleSort = (column: TableColumn<T>) => {
    if (!sortable || !column.sortable || !onSort) return;

    const direction = column.sortDirection === 'asc' ? 'desc' : 'asc';
    onSort(column, direction);
  };

  const baseClasses = 'bg-gray-50 border-b border-border-primary';
  const headerClasses = cn(baseClasses, className);

  return (
    <thead className={headerClasses}>
      <tr>
        {columns.map(column => {
          const alignmentClasses = getAlignmentClasses(column.align);
          const sortableClasses =
            column.sortable && sortable
              ? 'cursor-pointer hover:bg-gray-100'
              : '';
          const widthStyle = column.width
            ? {
                width:
                  typeof column.width === 'number'
                    ? `${column.width}px`
                    : column.width,
              }
            : {};

          return (
            <th
              key={String(column.key)}
              className={cn(
                'px-4 py-3 font-medium text-gray-700',
                alignmentClasses,
                sortableClasses,
                column.className || ''
              )}
              style={widthStyle}
              onClick={() => handleSort(column)}
            >
              <div className='flex items-center gap-2'>
                <span>{column.label}</span>
                {column.sortable && sortable && (
                  <div className='flex flex-col'>
                    <svg
                      className={cn(
                        'w-3 h-3 transition-colors',
                        column.sortDirection === 'asc'
                          ? 'text-primary'
                          : 'text-gray-400'
                      )}
                      fill='currentColor'
                      viewBox='0 0 20 20'
                    >
                      <path
                        fillRule='evenodd'
                        d='M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z'
                        clipRule='evenodd'
                      />
                    </svg>
                    <svg
                      className={cn(
                        'w-3 h-3 -mt-1 transition-colors',
                        column.sortDirection === 'desc'
                          ? 'text-primary'
                          : 'text-gray-400'
                      )}
                      fill='currentColor'
                      viewBox='0 0 20 20'
                    >
                      <path
                        fillRule='evenodd'
                        d='M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z'
                        clipRule='evenodd'
                      />
                    </svg>
                  </div>
                )}
              </div>
            </th>
          );
        })}
      </tr>
    </thead>
  );
};

export default TableHeader;
