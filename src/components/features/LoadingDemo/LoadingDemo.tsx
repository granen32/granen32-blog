'use client';

import { useState } from 'react';

import {
  AsyncWrapper,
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
import { Spinner } from '@/components/ui/Spinner';
import { CommonSize } from '@/constant/ui/common';

// 내부 컴포넌트들
interface UserData {
  name: string;
  email: string;
  avatar: string;
  bio: string;
}

const UserProfileSection = () => {
  const { setLoading } = useLoading();
  const [userData, setUserData] = useState<UserData | null>(null);

  const loadUserData = () => {
    setLoading('userProfile', true);
    setTimeout(() => {
      setUserData({
        name: '김철수',
        email: 'kim@example.com',
        avatar: 'https://picsum.photos/100/100?random=1',
        bio: '프론트엔드 개발자입니다. React와 TypeScript를 주로 사용합니다.',
      });
      setLoading('userProfile', false);
    }, 1500);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold mb-4">사용자 프로필</h2>
      <button
        onClick={loadUserData}
        className="mb-4 px-4 py-2 bg-blue-500 text-primary rounded hover:bg-blue-600"
      >
        프로필 로드
      </button>

      <SectionLoader
        sectionKey="userProfile"
        skeleton={
          <div className="flex items-center space-x-4">
            <SkeletonAvatar size="LARGE" />
            <div className="flex-1">
              <Skeleton className="w-1/3 h-6 mb-2" variant="text" />
              <Skeleton className="w-1/2 h-4 mb-2" variant="text" />
              <SkeletonText lines={2} />
            </div>
          </div>
        }
      >
        {userData && (
          <div className="flex items-center space-x-4">
            <img
              src={userData.avatar}
              alt={userData.name}
              className="w-16 h-16 rounded-full"
            />
            <div>
              <h3 className="text-lg font-semibold">{userData.name}</h3>
              <p className="text-primary">{userData.email}</p>
              <p className="text-gray-500 mt-2">{userData.bio}</p>
            </div>
          </div>
        )}
      </SectionLoader>
    </div>
  );
};

interface TableData {
  id: number;
  name: string;
  price: string;
  stock: number;
}

const DataTableSection = () => {
  const { setLoading } = useLoading();
  const [tableData, setTableData] = useState<TableData[]>([]);

  const loadTableData = () => {
    setLoading('dataTable', true);
    setTimeout(() => {
      setTableData([
        { id: 1, name: '제품 A', price: '10,000원', stock: 50 },
        { id: 2, name: '제품 B', price: '15,000원', stock: 30 },
        { id: 3, name: '제품 C', price: '20,000원', stock: 25 },
        { id: 4, name: '제품 D', price: '25,000원', stock: 15 },
      ]);
      setLoading('dataTable', false);
    }, 2000);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold mb-4">데이터 테이블</h2>
      <button
        onClick={loadTableData}
        className="mb-4 px-4 py-2 bg-green-500 text-primary rounded hover:bg-green-600"
      >
        테이블 데이터 로드
      </button>

      <SectionLoader
        sectionKey="dataTable"
        skeleton={<SkeletonTable rows={4} columns={4} />}
      >
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2">ID</th>
              <th className="text-left p-2">제품명</th>
              <th className="text-left p-2">가격</th>
              <th className="text-left p-2">재고</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map(item => (
              <tr key={item.id} className="border-b">
                <td className="p-2">{item.id}</td>
                <td className="p-2">{item.name}</td>
                <td className="p-2">{item.price}</td>
                <td className="p-2">{item.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionLoader>
    </div>
  );
};

const ImageGallerySection = () => {
  const { setLoading } = useLoading();
  const [images, setImages] = useState<string[]>([]);

  const loadImages = () => {
    setLoading('imageGallery', true);
    setTimeout(() => {
      setImages([
        'https://picsum.photos/200/200?random=1',
        'https://picsum.photos/200/200?random=2',
        'https://picsum.photos/200/200?random=3',
        'https://picsum.photos/200/200?random=4',
        'https://picsum.photos/200/200?random=5',
        'https://picsum.photos/200/200?random=6',
      ]);
      setLoading('imageGallery', false);
    }, 1800);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold mb-4">이미지 갤러리</h2>
      <button
        onClick={loadImages}
        className="mb-4 px-4 py-2 bg-purple-500 text-primary rounded hover:bg-purple-600"
      >
        이미지 로드
      </button>

      <SectionLoader
        sectionKey="imageGallery"
        skeleton={<SkeletonImageGrid rows={2} columns={3} />}
      >
        <div className="grid grid-cols-3 gap-4">
          {images.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`이미지 ${index + 1}`}
              className="w-full aspect-square object-cover rounded-lg"
            />
          ))}
        </div>
      </SectionLoader>
    </div>
  );
};

const SimpleLoadingExample = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [content, setContent] = useState<string>('');

  const loadContent = () => {
    setIsLoading(true);
    setTimeout(() => {
      setContent('로딩이 완료되었습니다! 이제 실제 콘텐츠를 볼 수 있습니다.');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold mb-4">간단한 로딩 예시</h2>
      <button
        onClick={loadContent}
        className="mb-4 px-4 py-2 bg-red-500 text-primary rounded hover:bg-red-600"
      >
        콘텐츠 로드
      </button>

      <LoadingWrapper
        isLoading={isLoading}
        skeleton={
          <div className="space-y-3">
            <Skeleton className="w-full h-4" variant="text" />
            <Skeleton className="w-3/4 h-4" variant="text" />
            <Skeleton className="w-1/2 h-4" variant="text" />
          </div>
        }
      >
        <p className="text-primary">{content}</p>
      </LoadingWrapper>
    </div>
  );
};

const AsyncLoadingExample = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold mb-4">비동기 로딩 예시</h2>
      <p className="text-primary mb-4">
        컴포넌트가 마운트되면 자동으로 로딩됩니다.
      </p>

      <AsyncWrapper
        delay={1000}
        minLoadingTime={2000}
        skeleton={<SkeletonList items={3} />}
      >
        <div className="space-y-2">
          <p className="text-primary">✅ 비동기 로딩이 완료되었습니다!</p>
          <p className="text-primary">✅ 최소 로딩 시간이 지났습니다!</p>
          <p className="text-primary">✅ 이제 실제 콘텐츠를 볼 수 있습니다!</p>
        </div>
      </AsyncWrapper>
    </div>
  );
};

// 메인 데모 컴포넌트
const LoadingDemoContent = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-primary mb-8 text-center">
          스켈레톤 UI & 로딩 컴포넌트 데모
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <UserProfileSection />
          <DataTableSection />
          <ImageGallerySection />
          <SimpleLoadingExample />
          <AsyncLoadingExample />

          {/* 스켈레톤 컴포넌트 예시 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4">
              스켈레톤 컴포넌트 예시
            </h2>
            <div className="space-y-4">
              <SkeletonCard />
              <SkeletonList items={3} />
            </div>
          </div>

          {/* 스피너 예시 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4">스피너 예시</h2>
            <div className="flex items-center space-x-4">
              <Spinner size={CommonSize.SMALL} />
              <Spinner size={CommonSize.MEDIUM} />
              <Spinner size={CommonSize.LARGE} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LoadingDemo = () => {
  return (
    <LoadingProvider>
      <LoadingDemoContent />
    </LoadingProvider>
  );
};
