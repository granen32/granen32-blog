'use client';

import { arrayMove } from '@dnd-kit/sortable';
import { useState } from 'react';

import { DragDropContainer, DraggableItem } from '@/components/ui/DragDrop';

interface ListItem {
  id: string;
  title: string;
  description: string;
}

export const DragDropTest = () => {
  const [items, setItems] = useState<ListItem[]>([
    {
      id: '1',
      title: '첫 번째 아이템',
      description: '이것은 첫 번째 드래그 가능한 아이템입니다.',
    },
    {
      id: '2',
      title: '두 번째 아이템',
      description: '이것은 두 번째 드래그 가능한 아이템입니다.',
    },
    {
      id: '3',
      title: '세 번째 아이템',
      description: '이것은 세 번째 드래그 가능한 아이템입니다.',
    },
    {
      id: '4',
      title: '네 번째 아이템',
      description: '이것은 네 번째 드래그 가능한 아이템입니다.',
    },
    {
      id: '5',
      title: '다섯 번째 아이템',
      description: '이것은 다섯 번째 드래그 가능한 아이템입니다.',
    },
  ]);

  const handleReorder = (fromIndex: number, toIndex: number) => {
    console.log('드래그&드롭:', {
      fromIndex,
      toIndex,
      items: items.map(item => item.title),
    });

    // 같은 위치로 드롭한 경우 아무것도 하지 않음
    if (fromIndex === toIndex) {
      console.log('같은 위치로 드롭 - 변경 없음');
      return;
    }

    // @dnd-kit의 arrayMove 유틸리티 사용 - 가장 안전하고 정확한 방법
    const newItems = arrayMove(items, fromIndex, toIndex);
    setItems(newItems);

    console.log(
      '결과:',
      newItems.map((item: ListItem) => item.title)
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-semibold mb-4 text-primary">
        아이템 목록 (드래그하여 순서 변경)
      </h2>

      <DragDropContainer
        onReorder={handleReorder}
        items={items.map(item => item.id)}
        className="space-y-3"
      >
        {items.map((item, currentIndex) => (
          <DraggableItem
            key={item.id}
            id={item.id}
            index={currentIndex}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-semibold text-sm">
                  {item.id}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-primary">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
              <div className="text-gray-400">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 8h16M4 16h16"
                  />
                </svg>
              </div>
            </div>
          </DraggableItem>
        ))}
      </DragDropContainer>
    </div>
  );
};
