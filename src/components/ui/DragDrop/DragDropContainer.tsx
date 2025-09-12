'use client';

import {
  closestCenter,
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  horizontalListSortingStrategy,
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import React, { ReactNode } from 'react';

import { cn } from '@/utils/cn';

interface DragDropContainerProps {
  children: ReactNode;
  onReorder?: (fromIndex: number, toIndex: number) => void;
  onDrop?: (draggedItem: unknown, targetContainer: string) => void;
  containerId?: string;
  acceptFrom?: string[];
  className?: string;
  direction?: 'vertical' | 'horizontal';
  items?: string[];
}

export const DragDropContainer: React.FC<DragDropContainerProps> = ({
  children,
  onReorder,
  onDrop,
  containerId = 'default',
  acceptFrom = [],
  className,
  direction = 'vertical',
  items = [],
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    console.log('드래그 시작:', event.active.id);
  };

  const handleDragOver = (_event: DragOverEvent) => {
    // 드래그 오버 시 필요한 로직
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // 같은 컨테이너 내에서의 순서 변경
    if (activeId !== overId && onReorder) {
      const oldIndex = items.indexOf(activeId);
      const newIndex = items.indexOf(overId);

      if (oldIndex !== -1 && newIndex !== -1) {
        onReorder(oldIndex, newIndex);
      }
    }

    // 다른 컨테이너로의 드롭
    if (onDrop && over.data.current?.containerId !== containerId) {
      const draggedItem = active.data.current?.item;
      const targetContainer = over.data.current?.containerId || overId;
      onDrop(draggedItem, targetContainer);
    }
  };

  const strategy =
    direction === 'horizontal'
      ? horizontalListSortingStrategy
      : verticalListSortingStrategy;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={items} strategy={strategy}>
        <div
          className={cn('drag-drop-container', className)}
          data-container-id={containerId}
          data-accept-from={acceptFrom.join(',')}
        >
          {children}
        </div>
      </SortableContext>
    </DndContext>
  );
};
