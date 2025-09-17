import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';

import {
  SuspenseAvatar,
  SuspenseCard,
  SuspenseImageGrid,
  SuspenseList,
  SuspenseSkeleton,
  SuspenseTable,
  SuspenseText,
} from './SuspenseSkeleton';

// 비동기 컴포넌트 시뮬레이터
const AsyncComponent = ({
  delay = 2000,
  content = '로딩된 콘텐츠',
}: {
  delay?: number;
  content?: string;
}) => {
  const [data, setData] = useState<string | null>(null);

  // 실제로는 여기서 API 호출 등을 시뮬레이션
  setTimeout(() => {
    setData(content);
  }, delay);

  if (!data) {
    throw new Promise(resolve => setTimeout(resolve, delay));
  }

  return (
    <div className='p-4 border border-gray-200  rounded-lg'>
      <h3 className='text-lg font-semibold mb-2'>{data}</h3>
      <p className='text-primary '>이 콘텐츠는 {delay}ms 후에 로드됩니다.</p>
    </div>
  );
};

const meta: Meta<typeof SuspenseSkeleton> = {
  title: 'UI/SuspenseSkeleton',
  component: SuspenseSkeleton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Suspense와 함께 사용하는 스켈레톤 로딩 컴포넌트입니다.',
      },
    },
  },
  argTypes: {
    type: {
      control: { type: 'select' },
      options: [
        'card',
        'avatar',
        'text',
        'table',
        'imageGrid',
        'list',
        'custom',
      ],
      description: '스켈레톤 타입',
    },
    children: {
      control: false,
      description: '로딩될 자식 컴포넌트',
    },
    fallback: {
      control: false,
      description: '커스텀 fallback 컴포넌트',
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 스토리
export const Default: Story = {
  render: () => (
    <SuspenseSkeleton type='custom'>
      <AsyncComponent delay={2000} content='기본 스켈레톤' />
    </SuspenseSkeleton>
  ),
};

// 카드 스켈레톤
export const CardSkeleton: Story = {
  render: () => (
    <div className='w-80'>
      <SuspenseCard
        cardOptions={{
          showImage: true,
          showTitle: true,
          showDescription: true,
          showActions: true,
        }}
      >
        <AsyncComponent delay={3000} content='카드 콘텐츠' />
      </SuspenseCard>
    </div>
  ),
};

// 아바타 스켈레톤
export const AvatarSkeleton: Story = {
  render: () => (
    <div className='flex items-center gap-4'>
      <SuspenseAvatar avatarOptions={{ size: 'SMALL' }}>
        <AsyncComponent delay={1500} content='작은 아바타' />
      </SuspenseAvatar>
      <SuspenseAvatar avatarOptions={{ size: 'MEDIUM' }}>
        <AsyncComponent delay={1500} content='중간 아바타' />
      </SuspenseAvatar>
      <SuspenseAvatar avatarOptions={{ size: 'LARGE' }}>
        <AsyncComponent delay={1500} content='큰 아바타' />
      </SuspenseAvatar>
    </div>
  ),
};

// 텍스트 스켈레톤
export const TextSkeleton: Story = {
  render: () => (
    <div className='w-80'>
      <SuspenseText textOptions={{ lines: 4, lastLineWidth: 'w-2/3' }}>
        <AsyncComponent delay={2500} content='텍스트 콘텐츠' />
      </SuspenseText>
    </div>
  ),
};

// 테이블 스켈레톤
export const TableSkeleton: Story = {
  render: () => (
    <div className='w-full max-w-4xl'>
      <SuspenseTable tableOptions={{ rows: 5, columns: 4 }}>
        <AsyncComponent delay={4000} content='테이블 데이터' />
      </SuspenseTable>
    </div>
  ),
};

// 이미지 그리드 스켈레톤
export const ImageGridSkeleton: Story = {
  render: () => (
    <div className='w-96'>
      <SuspenseImageGrid imageGridOptions={{ rows: 2, columns: 3 }}>
        <AsyncComponent delay={3500} content='이미지 그리드' />
      </SuspenseImageGrid>
    </div>
  ),
};

// 리스트 스켈레톤
export const ListSkeleton: Story = {
  render: () => (
    <div className='w-80'>
      <SuspenseList listOptions={{ items: 5, showAvatar: true }}>
        <AsyncComponent delay={3000} content='리스트 아이템들' />
      </SuspenseList>
    </div>
  ),
};

// 다양한 지연 시간
export const DifferentDelays: Story = {
  render: () => (
    <div className='space-y-4 w-80'>
      <SuspenseSkeleton type='text'>
        <AsyncComponent delay={1000} content='빠른 로딩 (1초)' />
      </SuspenseSkeleton>
      <SuspenseSkeleton type='text'>
        <AsyncComponent delay={3000} content='보통 로딩 (3초)' />
      </SuspenseSkeleton>
      <SuspenseSkeleton type='text'>
        <AsyncComponent delay={5000} content='느린 로딩 (5초)' />
      </SuspenseSkeleton>
    </div>
  ),
};

// 커스텀 fallback
export const CustomFallback: Story = {
  render: () => (
    <SuspenseSkeleton
      fallback={
        <div className='p-4 border border-blue-200 bg-blue-50  rounded-lg'>
          <div className='flex items-center gap-2'>
            <div className='w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin' />
            <span className='text-blue-600'>커스텀 로딩 중...</span>
          </div>
        </div>
      }
    >
      <AsyncComponent delay={3000} content='커스텀 fallback 사용' />
    </SuspenseSkeleton>
  ),
};

// 실제 사용 시나리오 - 프로필 카드
export const ProfileCard: Story = {
  render: () => (
    <div className='w-80'>
      <SuspenseCard
        cardOptions={{
          showImage: true,
          showTitle: true,
          showDescription: true,
          showActions: true,
        }}
      >
        <div className='p-4 border border-gray-200  rounded-lg'>
          <div className='w-full h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg mb-4' />
          <h3 className='text-xl font-semibold mb-2'>사용자 프로필</h3>
          <p className='text-primary  mb-4'>
            이것은 로딩된 프로필 정보입니다. 실제로는 API에서 가져온 데이터가
            표시됩니다.
          </p>
          <div className='flex gap-2'>
            <button className='px-4 py-2 bg-blue-600 text-primary rounded-md hover:bg-blue-700'>
              팔로우
            </button>
            <button className='px-4 py-2 border border-gray-300  rounded-md hover:bg-gray-50 '>
              메시지
            </button>
          </div>
        </div>
      </SuspenseCard>
    </div>
  ),
};

// 실제 사용 시나리오 - 대시보드
export const Dashboard: Story = {
  render: () => (
    <div className='w-full max-w-6xl space-y-6'>
      {/* 헤더 */}
      <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-bold'>대시보드</h1>
        <SuspenseAvatar avatarOptions={{ size: 'MEDIUM' }}>
          <div className='w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-primary font-semibold'>
            U
          </div>
        </SuspenseAvatar>
      </div>

      {/* 통계 카드들 */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        {[1, 2, 3].map(i => (
          <SuspenseCard
            key={i}
            cardOptions={{ showImage: false, showActions: false }}
          >
            <div className='p-4 border border-gray-200  rounded-lg'>
              <h3 className='text-lg font-semibold mb-2'>통계 {i}</h3>
              <p className='text-3xl font-bold text-blue-600'>1,234</p>
              <p className='text-sm text-primary '>+12% 이번 달</p>
            </div>
          </SuspenseCard>
        ))}
      </div>

      {/* 테이블 */}
      <SuspenseTable tableOptions={{ rows: 4, columns: 3 }}>
        <div className='w-full'>
          <h2 className='text-xl font-semibold mb-4'>최근 활동</h2>
          <div className='border border-gray-200  rounded-lg overflow-hidden'>
            <table className='w-full'>
              <thead className='bg-gray-50 '>
                <tr>
                  <th className='px-4 py-2 text-left'>사용자</th>
                  <th className='px-4 py-2 text-left'>액션</th>
                  <th className='px-4 py-2 text-left'>시간</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4].map(i => (
                  <tr key={i} className='border-t border-gray-200 '>
                    <td className='px-4 py-2'>사용자 {i}</td>
                    <td className='px-4 py-2'>로그인</td>
                    <td className='px-4 py-2'>2분 전</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SuspenseTable>
    </div>
  ),
};

// 에러 처리 예제
export const ErrorHandling: Story = {
  render: () => {
    const ErrorComponent = () => {
      throw new Error('의도적인 에러');
    };

    return (
      <SuspenseSkeleton
        type='text'
        fallback={
          <div className='p-4 border border-red-200 bg-red-50  rounded-lg'>
            <p className='text-red-600 '>에러가 발생했습니다.</p>
          </div>
        }
      >
        <ErrorComponent />
      </SuspenseSkeleton>
    );
  },
};
