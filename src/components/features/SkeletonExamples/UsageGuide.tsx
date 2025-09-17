'use client';

import { useState } from 'react';

import {
  LoadingProvider,
  LoadingWrapper,
  SectionLoader,
  useLoading,
} from '@/components/ui/LoadingWrapper';
import {
  Skeleton,
  SkeletonAvatar,
  SkeletonCard,
  SkeletonImageGrid,
  SkeletonList,
  SkeletonTable,
  SkeletonText,
} from '@/components/ui/Skeleton';

// 1. 기본 사용법
const BasicUsage = () => {
  return (
    <div className='bg-white p-6 rounded-lg shadow'>
      <h3 className='text-lg font-semibold mb-4'>1. 기본 사용법</h3>
      <div className='space-y-4'>
        <div>
          <h4 className='font-medium mb-2'>기본 스켈레톤</h4>
          <Skeleton className='w-full h-4' />
        </div>
        <div>
          <h4 className='font-medium mb-2'>텍스트 스켈레톤</h4>
          <Skeleton variant='text' className='w-3/4 h-4' />
        </div>
        <div>
          <h4 className='font-medium mb-2'>원형 스켈레톤 (아바타)</h4>
          <Skeleton variant='circular' className='w-12 h-12' />
        </div>
        <div>
          <h4 className='font-medium mb-2'>사각형 스켈레톤 (이미지)</h4>
          <Skeleton variant='rectangular' className='w-32 h-24' />
        </div>
      </div>
    </div>
  );
};

// 2. LoadingWrapper 사용법
const LoadingWrapperExample = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [content, setContent] = useState('');

  const loadContent = () => {
    setIsLoading(true);
    setTimeout(() => {
      setContent('로딩 완료!');
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className='bg-white p-6 rounded-lg shadow'>
      <h3 className='text-lg font-semibold mb-4'>2. LoadingWrapper 사용법</h3>
      <button
        onClick={loadContent}
        className='mb-4 px-4 py-2 bg-blue-500 text-primary rounded'
      >
        로딩 시작
      </button>

      <LoadingWrapper
        isLoading={isLoading}
        skeleton={<SkeletonText lines={3} />}
      >
        <p>{content}</p>
      </LoadingWrapper>
    </div>
  );
};

// 3. SectionLoader 사용법
const SectionLoaderExample = () => {
  const { setLoading } = useLoading();
  const [data, setData] = useState<{ title: string; content: string } | null>(
    null
  );

  const loadData = () => {
    setLoading('example', true);
    setTimeout(() => {
      setData({ title: '제목', content: '내용입니다.' });
      setLoading('example', false);
    }, 2000);
  };

  return (
    <div className='bg-white p-6 rounded-lg shadow'>
      <h3 className='text-lg font-semibold mb-4'>3. SectionLoader 사용법</h3>
      <button
        onClick={loadData}
        className='mb-4 px-4 py-2 bg-green-500 text-primary rounded'
      >
        데이터 로드
      </button>

      <SectionLoader
        sectionKey='example'
        skeleton={
          <div>
            <Skeleton className='w-1/2 h-6 mb-2' />
            <SkeletonText lines={2} />
          </div>
        }
      >
        {data && (
          <div>
            <h4 className='text-lg font-semibold'>{data.title}</h4>
            <p>{data.content}</p>
          </div>
        )}
      </SectionLoader>
    </div>
  );
};

// 4. 복합 스켈레톤 예시
const ComplexSkeletonExample = () => {
  return (
    <div className='bg-white p-6 rounded-lg shadow'>
      <h3 className='text-lg font-semibold mb-4'>4. 복합 스켈레톤 예시</h3>

      <div className='space-y-6'>
        {/* 카드 스켈레톤 */}
        <div>
          <h4 className='font-medium mb-2'>카드 스켈레톤</h4>
          <SkeletonCard />
        </div>

        {/* 테이블 스켈레톤 */}
        <div>
          <h4 className='font-medium mb-2'>테이블 스켈레톤</h4>
          <SkeletonTable rows={3} columns={4} />
        </div>

        {/* 이미지 그리드 스켈레톤 */}
        <div>
          <h4 className='font-medium mb-2'>이미지 그리드 스켈레톤</h4>
          <SkeletonImageGrid rows={2} columns={3} />
        </div>

        {/* 리스트 스켈레톤 */}
        <div>
          <h4 className='font-medium mb-2'>리스트 스켈레톤</h4>
          <SkeletonList items={3} />
        </div>
      </div>
    </div>
  );
};

// 5. 실제 사용 패턴
const RealWorldPatterns = () => {
  return (
    <div className='bg-white p-6 rounded-lg shadow'>
      <h3 className='text-lg font-semibold mb-4'>5. 실제 사용 패턴</h3>

      <div className='space-y-4 text-sm'>
        <div className='p-4 bg-gray-50 rounded'>
          <h4 className='font-medium mb-2'>📱 모바일 앱 스타일</h4>
          <div className='flex items-center gap-3'>
            <SkeletonAvatar size='MEDIUM' />
            <div className='flex-1'>
              <Skeleton className='w-1/3 h-4 mb-1' />
              <Skeleton className='w-2/3 h-3' />
            </div>
          </div>
        </div>

        <div className='p-4 bg-gray-50 rounded'>
          <h4 className='font-medium mb-2'>🛒 쇼핑몰 상품 카드</h4>
          <div className='border rounded p-3'>
            <Skeleton className='w-full h-32 mb-3' variant='rectangular' />
            <Skeleton className='w-3/4 h-4 mb-2' />
            <Skeleton className='w-1/2 h-4' />
          </div>
        </div>

        <div className='p-4 bg-gray-50 rounded'>
          <h4 className='font-medium mb-2'>📊 대시보드 통계</h4>
          <div className='grid grid-cols-3 gap-2'>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className='text-center'>
                <Skeleton className='w-8 h-6 mx-auto mb-1' />
                <Skeleton className='w-12 h-3 mx-auto' />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 메인 가이드 컴포넌트
const UsageGuideContent = () => {
  return (
    <div className='min-h-screen bg-gray-50 py-8'>
      <div className='max-w-6xl mx-auto px-4'>
        <h1 className='text-3xl font-bold text-primary mb-8 text-center'>
          스켈레톤 UI 사용 가이드
        </h1>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          <BasicUsage />
          <LoadingWrapperExample />
          <SectionLoaderExample />
          <ComplexSkeletonExample />
          <RealWorldPatterns />
        </div>

        <div className='mt-8 bg-white rounded-lg shadow-lg p-6'>
          <h2 className='text-xl font-semibold mb-4'>💡 베스트 프랙티스</h2>
          <div className='text-primary space-y-2'>
            <p>
              • <strong>실제 콘텐츠와 유사하게</strong>: 스켈레톤이 실제
              콘텐츠의 모양과 비슷해야 함
            </p>
            <p>
              • <strong>적절한 크기</strong>: 너무 크거나 작지 않게 실제 콘텐츠
              크기에 맞춤
            </p>
            <p>
              • <strong>애니메이션</strong>: pulse 애니메이션으로 로딩 중임을
              명확히 표시
            </p>
            <p>
              • <strong>섹션별 관리</strong>: 전체 페이지가 아닌 각 섹션별로
              독립적인 로딩 상태 관리
            </p>
            <p>
              • <strong>접근성</strong>: 스크린 리더 사용자를 위한 적절한 라벨
              제공
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const UsageGuide = () => {
  return (
    <LoadingProvider>
      <UsageGuideContent />
    </LoadingProvider>
  );
};
