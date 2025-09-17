'use client';

import TableRow from './TableRow';
import { TableBodyProps } from './types';

import { cn } from '@/utils/cn';

const TableBody = <T extends Record<string, unknown>>({
  data,
  columns,
  onRowClick,
  selectable = false,
  selectedRows = [],
  onSelectionChange,
  rowClassName,
  cellClassName,
  className,
}: TableBodyProps<T>) => {
  const baseClasses = 'divide-y divide-border-primary';
  const bodyClasses = cn(baseClasses, className);

  const handleRowSelection = (record: T, selected: boolean) => {
    if (!onSelectionChange) return;

    if (selected) {
      onSelectionChange([...selectedRows, record]);
    } else {
      onSelectionChange(selectedRows.filter(item => item !== record));
    }
  };

  return (
    <tbody className={bodyClasses}>
      {data.map((record, index) => {
        const isSelected = selectedRows.includes(record);

        return (
          <TableRow
            key={index}
            record={record}
            columns={columns}
            index={index}
            {...(onRowClick && { onRowClick })}
            selectable={selectable}
            selected={isSelected}
            onSelectionChange={selected => handleRowSelection(record, selected)}
            {...(rowClassName && { rowClassName })}
            {...(cellClassName && { cellClassName })}
          />
        );
      })}
    </tbody>
  );
};

export default TableBody;
