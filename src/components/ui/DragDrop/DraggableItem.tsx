'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ReactNode } from 'react';

import { cn } from '@/utils/cn';

interface DraggableItemProps {
  id: string;
  index: number;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  itemType?: string;
  itemData?: unknown;
}

export const DraggableItem = ({
  id,
  index,
  children,
  className,
  disabled = false,
  itemType = 'default',
  itemData,
}: DraggableItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,
    data: {
      item: itemData,
      itemType,
      index,
    },
    disabled,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        'draggable',
        'transition-all duration-200 ease-in-out',
        'cursor-move select-none',
        {
          'cursor-not-allowed opacity-50': disabled,
          'opacity-50 scale-105': isDragging,
        },
        className
      )}
    >
      {children}
    </div>
  );
};
