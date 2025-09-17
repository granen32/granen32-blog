'use client';

import { useMemo, useState } from 'react';

import TableBody from './TableBody';
import TableHeader from './TableHeader';
import { TableColumn, TableProps } from './types';

import { Container, Section } from '@/components/ui/Layout';
import { cn } from '@/utils/cn';

const Table = <T extends Record<string, unknown>>({
  data,
  columns,
  size = 'md',
  variant = 'default',
  loading = false,
  emptyText = '데이터가 없습니다.',
  onRowClick,
  selectable = false,
  selectedRows = [],
  onSelectionChange,
  onSortChange,
  className,
  headerClassName,
  bodyClassName,
  rowClassName,
  cellClassName,
}: TableProps<T>) => {
  const [sortColumn, setSortColumn] = useState<TableColumn<T> | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const getSizeClasses = (size: string) => {
    const sizeMap = {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
    };
    return sizeMap[size as keyof typeof sizeMap] || sizeMap.md;
  };

  const getVariantClasses = (variant: string) => {
    const variantMap = {
      default: 'border-separate border-spacing-0',
      bordered: 'border-collapse border border-border-primary',
      striped: 'border-separate border-spacing-0',
      hoverable: 'border-separate border-spacing-0',
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  const handleSort = (column: TableColumn<T>) => {
    if (!column.sortable) return;

    const newDirection =
      sortColumn?.key === column.key && sortDirection === 'asc'
        ? 'desc'
        : 'asc';

    setSortColumn(column);
    setSortDirection(newDirection);
    onSortChange?.(column, newDirection);
  };

  const sortedData = useMemo(() => {
    if (!sortColumn || !sortColumn.sortFn) return data;

    return [...data].sort((a, b) => {
      const result = sortColumn.sortFn!(a, b);
      return sortDirection === 'asc' ? result : -result;
    });
  }, [data, sortColumn, sortDirection]);

  const visibleColumns = useMemo(() => {
    return columns.filter(column => !column.hidden);
  }, [columns]);

  const baseClasses = 'w-full';
  const sizeClasses = getSizeClasses(size);
  const variantClasses = getVariantClasses(variant);

  const tableClasses = cn(baseClasses, sizeClasses, variantClasses, className);

  if (loading) {
    return (
      <Section className='p-8'>
        <div className='flex items-center justify-center'>
          <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-primary'></div>
          <span className='ml-2'>로딩 중...</span>
        </div>
      </Section>
    );
  }

  if (!data.length) {
    return (
      <Section className='p-8'>
        <div className='flex items-center justify-center text-gray-500'>
          {emptyText}
        </div>
      </Section>
    );
  }

  return (
    <Container className='overflow-x-auto'>
      <Section variant='default' className='p-0'>
        <table className={tableClasses}>
          <TableHeader
            columns={visibleColumns}
            sortable={true}
            onSort={handleSort}
            className={headerClassName || ''}
          />
          <TableBody
            data={sortedData}
            columns={visibleColumns}
            {...(onRowClick && { onRowClick })}
            selectable={selectable}
            selectedRows={selectedRows}
            {...(onSelectionChange && { onSelectionChange })}
            {...(rowClassName && { rowClassName })}
            {...(cellClassName && { cellClassName })}
            className={bodyClassName || ''}
          />
        </table>
      </Section>
    </Container>
  );
};

export default Table;
