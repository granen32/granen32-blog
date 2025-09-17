'use client';

import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useEffect, useState } from 'react';

import { DraggableItem, DropZone } from '@/components/ui/DragDrop';
import {
  LoadingProvider,
  SectionLoader,
  useLoading,
} from '@/components/ui/LoadingWrapper';
import { Skeleton } from '@/components/ui/Skeleton';

interface Photo {
  id: string;
  src: string;
  title: string;
  description: string;
}

interface DropZoneData {
  id: string;
  photo: Photo | null;
}

// 내부 컴포넌트 - 로딩 상태를 사용
const PhotoGalleryContent = () => {
  const { setLoading } = useLoading();
  const [availablePhotos, setAvailablePhotos] = useState<Photo[]>([]);
  const [dropZones, setDropZones] = useState<DropZoneData[]>([
    { id: 'drop-zone-1', photo: null },
    { id: 'drop-zone-2', photo: null },
    { id: 'drop-zone-3', photo: null },
    { id: 'drop-zone-4', photo: null },
  ]);
  const [activeId, setActiveId] = useState<string | null>(null);

  // 사진 데이터 로딩 시뮬레이션
  useEffect(() => {
    setLoading('photos', true);

    const timer = setTimeout(() => {
      const photos: Photo[] = [
        {
          id: '1',
          src: 'https://picsum.photos/200/150?random=1',
          title: '사진 1',
          description: '첫 번째 사진입니다.',
        },
        {
          id: '2',
          src: 'https://picsum.photos/200/150?random=2',
          title: '사진 2',
          description: '두 번째 사진입니다.',
        },
        {
          id: '3',
          src: 'https://picsum.photos/200/150?random=3',
          title: '사진 3',
          description: '세 번째 사진입니다.',
        },
        {
          id: '4',
          src: 'https://picsum.photos/200/150?random=4',
          title: '사진 4',
          description: '네 번째 사진입니다.',
        },
        {
          id: '5',
          src: 'https://picsum.photos/200/150?random=5',
          title: '사진 5',
          description: '다섯 번째 사진입니다.',
        },
        {
          id: '6',
          src: 'https://picsum.photos/200/150?random=6',
          title: '사진 6',
          description: '여섯 번째 사진입니다.',
        },
      ];

      setAvailablePhotos(photos);
      setLoading('photos', false);
    }, 2000); // 2초 후 로딩 완료

    return () => clearTimeout(timer);
  }, [setLoading]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // 드롭 존에 사진 드롭
    if (overId.startsWith('drop-zone-')) {
      const photo = availablePhotos.find(p => p.id === activeId);
      if (photo) {
        // 기존 드롭 존에서 사진 제거
        setDropZones(prev =>
          prev.map(zone =>
            zone.photo?.id === activeId ? { ...zone, photo: null } : zone
          )
        );

        // 새로운 드롭 존에 사진 추가
        setDropZones(prev =>
          prev.map(zone => (zone.id === overId ? { ...zone, photo } : zone))
        );
      }
    }

    // 사용 가능한 사진 영역으로 드래그 (사진 제거)
    if (overId === 'available-photos') {
      setDropZones(prev =>
        prev.map(zone =>
          zone.photo?.id === activeId ? { ...zone, photo: null } : zone
        )
      );
    }

    // 사용 가능한 사진들 내에서 순서 변경
    if (
      overId !== activeId &&
      !overId.startsWith('drop-zone-') &&
      overId !== 'available-photos'
    ) {
      const oldIndex = availablePhotos.findIndex(p => p.id === activeId);
      const newIndex = availablePhotos.findIndex(p => p.id === overId);

      if (oldIndex !== -1 && newIndex !== -1) {
        setAvailablePhotos(prev => {
          const newPhotos = [...prev];
          const [movedPhoto] = newPhotos.splice(oldIndex, 1);
          if (movedPhoto) {
            newPhotos.splice(newIndex, 0, movedPhoto);
          }
          return newPhotos;
        });
      }
    }
  };

  const activePhoto = availablePhotos.find(p => p.id === activeId);

  return (
    <div className='min-h-screen bg-gray-50 py-8'>
      <div className='max-w-7xl mx-auto px-4'>
        <h1 className='text-3xl font-bold text-primary mb-8 text-center'>
          가로 레이아웃 사진 갤러리 드래그 & 드롭
        </h1>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
            {/* 왼쪽: 사용 가능한 사진들 */}
            <div className='bg-white rounded-lg shadow-lg p-6'>
              <h2 className='text-xl font-semibold mb-4 text-primary'>
                사용 가능한 사진들
              </h2>
              <SectionLoader
                sectionKey='photos'
                skeleton={
                  <div className='grid grid-cols-2 gap-4 min-h-[400px]'>
                    {Array.from({ length: 6 }).map((_, index) => (
                      <div key={index} className='bg-gray-100 rounded-lg p-2'>
                        <Skeleton
                          className='w-full h-32 mb-2'
                          variant='rectangular'
                        />
                        <Skeleton className='w-3/4 h-4 mb-1' variant='text' />
                        <Skeleton className='w-1/2 h-3' variant='text' />
                      </div>
                    ))}
                  </div>
                }
              >
                <SortableContext
                  items={availablePhotos.map(p => p.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div
                    id='available-photos'
                    className='grid grid-cols-2 gap-4 min-h-[400px]'
                  >
                    {availablePhotos.map((photo, index) => (
                      <DraggableItem
                        key={photo.id}
                        id={photo.id}
                        index={index}
                        itemType='photo'
                        itemData={photo}
                        className='bg-gray-100 rounded-lg p-2 hover:shadow-md transition-shadow'
                      >
                        <div className='text-center'>
                          <img
                            src={photo.src}
                            alt={photo.title}
                            className='w-full h-32 object-cover rounded-lg mb-2'
                          />
                          <h3 className='font-medium text-sm text-primary'>
                            {photo.title}
                          </h3>
                          <p className='text-xs text-gray-500'>
                            {photo.description}
                          </p>
                        </div>
                      </DraggableItem>
                    ))}
                  </div>
                </SortableContext>
              </SectionLoader>
            </div>

            {/* 오른쪽: 4개의 드롭 존 */}
            <div className='bg-white rounded-lg shadow-lg p-6'>
              <h2 className='text-xl font-semibold mb-4 text-primary'>
                선택된 사진들 (4개 슬롯)
              </h2>
              <div className='grid grid-cols-2 gap-4'>
                {dropZones.map((zone, index) => (
                  <DropZone
                    key={zone.id}
                    id={zone.id}
                    containerId='drop-zones'
                    acceptFrom={['photo']}
                    className='min-h-[200px] flex items-center justify-center'
                  >
                    {zone.photo ? (
                      <DraggableItem
                        key={zone.photo.id}
                        id={zone.photo.id}
                        index={index}
                        itemType='photo'
                        itemData={zone.photo}
                        className='w-full'
                      >
                        <div className='text-center'>
                          <img
                            src={zone.photo.src}
                            alt={zone.photo.title}
                            className='w-full h-32 object-cover rounded-lg mb-2'
                          />
                          <h3 className='font-medium text-sm text-primary'>
                            {zone.photo.title}
                          </h3>
                          <p className='text-xs text-gray-500'>
                            {zone.photo.description}
                          </p>
                        </div>
                      </DraggableItem>
                    ) : (
                      <div className='text-center text-gray-400'>
                        <div className='w-16 h-16 mx-auto mb-2 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center'>
                          <svg
                            className='w-8 h-8'
                            fill='none'
                            stroke='currentColor'
                            viewBox='0 0 24 24'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2}
                              d='M12 6v6m0 0v6m0-6h6m-6 0H6'
                            />
                          </svg>
                        </div>
                        <p className='text-sm'>슬롯 {index + 1}</p>
                        <p className='text-xs'>사진을 드래그하세요</p>
                      </div>
                    )}
                  </DropZone>
                ))}
              </div>
            </div>
          </div>

          <DragOverlay>
            {activePhoto ? (
              <div className='bg-white rounded-lg p-2 shadow-lg opacity-90'>
                <div className='text-center'>
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.title}
                    className='w-32 h-24 object-cover rounded-lg mb-2'
                  />
                  <h3 className='font-medium text-sm text-primary'>
                    {activePhoto.title}
                  </h3>
                </div>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>

        <div className='mt-8 bg-white rounded-lg shadow-lg p-6'>
          <h2 className='text-xl font-semibold mb-4 text-primary'>사용법</h2>
          <div className='text-primary space-y-2'>
            <p>
              • 왼쪽 사진을 오른쪽 4개 슬롯 중 하나로 드래그하여 배치할 수
              있습니다.
            </p>
            <p>• 각 슬롯에는 하나의 사진만 들어갈 수 있습니다.</p>
            <p>• 슬롯에 있는 사진을 왼쪽으로 드래그하면 제거됩니다.</p>
            <p>• 왼쪽 사진들 간의 순서를 변경할 수 있습니다.</p>
            <p>• 드래그 중에는 사진이 반투명하게 표시됩니다.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// 메인 컴포넌트 - LoadingProvider로 감싸기
export const PhotoGallery = () => {
  return (
    <LoadingProvider>
      <PhotoGalleryContent />
    </LoadingProvider>
  );
};
