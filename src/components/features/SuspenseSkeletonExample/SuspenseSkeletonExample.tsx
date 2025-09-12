'use client';

import { useState } from 'react';

import {
  SuspenseCard,
  SuspenseImageGrid,
  SuspenseList,
  SuspenseSkeleton,
  SuspenseTable,
  SuspenseText,
} from '@/components/ui/SuspenseSkeleton';

// 비동기 데이터 로딩 시뮬레이터
const AsyncDataLoader = <T,>({
  delay = 2000,
  data,
  children,
}: {
  delay?: number;
  data: T;
  children: (data: T) => React.ReactNode;
}) => {
  const [loadedData, setLoadedData] = useState<T | null>(null);

  // 실제로는 여기서 API 호출 등을 시뮬레이션
  if (!loadedData) {
    setTimeout(() => {
      setLoadedData(data);
    }, delay);
    throw new Promise(resolve => setTimeout(resolve, delay));
  }

  return <>{children(loadedData!)}</>;
};

// 사용자 프로필 데이터
const userProfileData = {
  name: '김철수',
  email: 'kim@example.com',
  avatar: 'https://via.placeholder.com/150',
  bio: '프론트엔드 개발자입니다. React와 TypeScript를 주로 사용합니다.',
  stats: {
    posts: 42,
    followers: 1234,
    following: 567,
  },
};

// 게시물 데이터
const postsData = [
  {
    id: 1,
    title: 'React 18의 새로운 기능들',
    excerpt: 'React 18에서 추가된 새로운 기능들을 살펴보겠습니다...',
    date: '2024-01-15',
  },
  {
    id: 2,
    title: 'TypeScript 베스트 프랙티스',
    excerpt: 'TypeScript를 더 효과적으로 사용하는 방법들...',
    date: '2024-01-14',
  },
  {
    id: 3,
    title: 'Next.js 14 업데이트',
    excerpt: 'Next.js 14의 주요 변경사항과 새로운 기능들...',
    date: '2024-01-13',
  },
];

// 통계 데이터
const statsData = [
  { label: '총 사용자', value: '12,345', change: '+12%' },
  { label: '활성 세션', value: '8,901', change: '+5%' },
  { label: '페이지 뷰', value: '45,678', change: '+23%' },
  { label: '전환율', value: '3.2%', change: '-2%' },
];

const SuspenseSkeletonExample = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-primary  mb-2">
          SuspenseSkeleton 컴포넌트 예제
        </h1>
        <p className="text-primary  mb-4">
          Suspense와 함께 사용하는 스켈레톤 로딩 컴포넌트의 다양한 사용 예시를
          확인해보세요
        </p>
        <button
          onClick={handleRefresh}
          className="px-4 py-2 bg-blue-600 text-primary rounded-md hover:bg-blue-700 transition-colors"
        >
          새로고침 (로딩 시뮬레이션)
        </button>
      </div>

      {/* 사용자 프로필 카드 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">
          사용자 프로필 카드
        </h2>
        <div className="max-w-md mx-auto">
          <SuspenseCard
            key={refreshKey}
            cardOptions={{
              showImage: true,
              showTitle: true,
              showDescription: true,
              showActions: true,
            }}
          >
            <AsyncDataLoader delay={3000} data={userProfileData}>
              {data => (
                <div className="p-4 border border-gray-200  rounded-lg">
                  <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg mb-4 flex items-center justify-center text-primary text-6xl font-bold">
                    {data.name.charAt(0)}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{data.name}</h3>
                  <p className="text-primary  mb-4">{data.bio}</p>
                  <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                    <div>
                      <div className="text-lg font-semibold">
                        {data.stats.posts}
                      </div>
                      <div className="text-sm text-primary ">게시물</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold">
                        {data.stats.followers}
                      </div>
                      <div className="text-sm text-primary ">팔로워</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold">
                        {data.stats.following}
                      </div>
                      <div className="text-sm text-primary ">팔로잉</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 px-4 py-2 bg-blue-600 text-primary rounded-md hover:bg-blue-700">
                      팔로우
                    </button>
                    <button className="flex-1 px-4 py-2 border border-gray-300  rounded-md hover:bg-gray-50 ">
                      메시지
                    </button>
                  </div>
                </div>
              )}
            </AsyncDataLoader>
          </SuspenseCard>
        </div>
      </section>

      {/* 통계 대시보드 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">통계 대시보드</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsData.map((stat, index) => (
            <SuspenseCard
              key={`${refreshKey}-${index}`}
              cardOptions={{
                showImage: false,
                showTitle: true,
                showDescription: false,
                showActions: false,
              }}
            >
              <AsyncDataLoader delay={2000 + index * 500} data={stat}>
                {data => (
                  <div className="p-4 border border-gray-200  rounded-lg">
                    <h3 className="text-sm font-medium text-primary  mb-1">
                      {data.label}
                    </h3>
                    <div className="text-2xl font-bold text-primary  mb-1">
                      {data.value}
                    </div>
                    <div
                      className={`text-sm ${data.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}
                    >
                      {data.change} 이번 달
                    </div>
                  </div>
                )}
              </AsyncDataLoader>
            </SuspenseCard>
          ))}
        </div>
      </section>

      {/* 게시물 리스트 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">게시물 리스트</h2>
        <div className="max-w-4xl mx-auto">
          <SuspenseList
            key={refreshKey}
            listOptions={{ items: 3, showAvatar: true }}
          >
            <AsyncDataLoader delay={2500} data={postsData}>
              {data => (
                <div className="space-y-4">
                  {data.map(post => (
                    <div
                      key={post.id}
                      className="flex items-start gap-4 p-4 border border-gray-200  rounded-lg"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-primary font-semibold">
                        {post.title.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-1">
                          {post.title}
                        </h3>
                        <p className="text-primary  mb-2">{post.excerpt}</p>
                        <p className="text-sm text-gray-500 ">{post.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </AsyncDataLoader>
          </SuspenseList>
        </div>
      </section>

      {/* 데이터 테이블 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">데이터 테이블</h2>
        <div className="max-w-4xl mx-auto">
          <SuspenseTable
            key={refreshKey}
            tableOptions={{ rows: 5, columns: 4 }}
          >
            <AsyncDataLoader delay={4000} data={statsData}>
              {data => (
                <div className="w-full">
                  <h3 className="text-lg font-semibold mb-4">월별 통계</h3>
                  <div className="border border-gray-200  rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50 ">
                        <tr>
                          <th className="px-4 py-2 text-left">항목</th>
                          <th className="px-4 py-2 text-left">현재값</th>
                          <th className="px-4 py-2 text-left">변화율</th>
                          <th className="px-4 py-2 text-left">상태</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.map((stat, index) => (
                          <tr key={index} className="border-t border-gray-200 ">
                            <td className="px-4 py-2">{stat.label}</td>
                            <td className="px-4 py-2 font-semibold">
                              {stat.value}
                            </td>
                            <td className="px-4 py-2">{stat.change}</td>
                            <td className="px-4 py-2">
                              <span
                                className={`px-2 py-1 rounded-full text-xs ${
                                  stat.change.startsWith('+')
                                    ? 'bg-green-100 text-green-800 '
                                    : 'bg-red-100 text-red-800'
                                }`}
                              >
                                {stat.change.startsWith('+') ? '증가' : '감소'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </AsyncDataLoader>
          </SuspenseTable>
        </div>
      </section>

      {/* 이미지 갤러리 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">이미지 갤러리</h2>
        <div className="max-w-2xl mx-auto">
          <SuspenseImageGrid
            key={refreshKey}
            imageGridOptions={{ rows: 2, columns: 3 }}
          >
            <AsyncDataLoader
              delay={3500}
              data={Array.from({ length: 6 }, (_, i) => i + 1)}
            >
              {data => (
                <div className="grid grid-cols-3 gap-4">
                  {data.map(index => (
                    <div
                      key={index}
                      className="aspect-square bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center text-primary text-2xl font-bold"
                    >
                      {index}
                    </div>
                  ))}
                </div>
              )}
            </AsyncDataLoader>
          </SuspenseImageGrid>
        </div>
      </section>

      {/* 다양한 로딩 시간 비교 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">
          다양한 로딩 시간 비교
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SuspenseText textOptions={{ lines: 3 }}>
            <AsyncDataLoader delay={1000} data="빠른 로딩 (1초)">
              {data => (
                <div className="p-4 border border-gray-200  rounded-lg">
                  <h3 className="font-semibold mb-2">{data}</h3>
                  <p className="text-primary ">
                    이 콘텐츠는 1초 후에 로드됩니다.
                  </p>
                </div>
              )}
            </AsyncDataLoader>
          </SuspenseText>

          <SuspenseText textOptions={{ lines: 3 }}>
            <AsyncDataLoader delay={3000} data="보통 로딩 (3초)">
              {data => (
                <div className="p-4 border border-gray-200  rounded-lg">
                  <h3 className="font-semibold mb-2">{data}</h3>
                  <p className="text-primary ">
                    이 콘텐츠는 3초 후에 로드됩니다.
                  </p>
                </div>
              )}
            </AsyncDataLoader>
          </SuspenseText>

          <SuspenseText textOptions={{ lines: 3 }}>
            <AsyncDataLoader delay={5000} data="느린 로딩 (5초)">
              {data => (
                <div className="p-4 border border-gray-200  rounded-lg">
                  <h3 className="font-semibold mb-2">{data}</h3>
                  <p className="text-primary ">
                    이 콘텐츠는 5초 후에 로드됩니다.
                  </p>
                </div>
              )}
            </AsyncDataLoader>
          </SuspenseText>
        </div>
      </section>

      {/* 커스텀 fallback 예제 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">커스텀 Fallback</h2>
        <div className="max-w-md mx-auto">
          <SuspenseSkeleton
            key={refreshKey}
            type="custom"
            fallback={
              <div className="p-4 border border-blue-200 bg-blue-50  rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                  <span className="text-blue-600 ">커스텀 로딩 중...</span>
                </div>
              </div>
            }
          >
            <AsyncDataLoader delay={3000} data="커스텀 fallback 사용">
              {data => (
                <div className="p-4 border border-gray-200  rounded-lg">
                  <h3 className="font-semibold mb-2">{data}</h3>
                  <p className="text-primary ">
                    이 콘텐츠는 커스텀 fallback을 사용합니다.
                  </p>
                </div>
              )}
            </AsyncDataLoader>
          </SuspenseSkeleton>
        </div>
      </section>
    </div>
  );
};

export default SuspenseSkeletonExample;
