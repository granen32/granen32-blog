'use client';

import { useDroppable } from '@dnd-kit/core';
import { ReactNode } from 'react';

import { cn } from '@/utils/cn';

interface DropZoneProps {
  id: string;
  children: ReactNode;
  className?: string;
  acceptFrom?: string[];
  containerId?: string;
}

export const DropZone = ({
  id,
  children,
  className,
  acceptFrom = [],
  containerId,
}: DropZoneProps) => {
  const { isOver, setNodeRef } = useDroppable({
    id,
    data: {
      containerId,
      acceptFrom,
    },
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'drop-zone',
        'transition-all duration-200 ease-in-out',
        'border-2 border-dashed rounded-lg p-4',
        {
          'border-blue-400 bg-blue-50': isOver,
          'border-gray-300 bg-gray-50': !isOver,
        },
        className
      )}
    >
      {children}
    </div>
  );
};
