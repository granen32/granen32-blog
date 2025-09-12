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
  SkeletonImageGrid,
  SkeletonList,
  SkeletonText,
} from '@/components/ui/Skeleton';

// 1. 사용자 프로필 카드 예시
const UserProfileCard = () => {
  const { setLoading } = useLoading();
  const [user, setUser] = useState<{
    name: string;
    role: string;
    avatar: string;
    bio: string;
    stats: { posts: number; followers: number; following: number };
  } | null>(null);

  const loadUser = () => {
    setLoading('userProfile', true);
    setTimeout(() => {
      setUser({
        name: '김철수',
        role: '프론트엔드 개발자',
        avatar: 'https://picsum.photos/80/80?random=1',
        bio: 'React, TypeScript, Next.js를 주로 사용합니다. 사용자 경험을 중시하는 개발자입니다.',
        stats: { posts: 42, followers: 1200, following: 300 },
      });
      setLoading('userProfile', false);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md">
      <h3 className="text-lg font-semibold mb-4">사용자 프로필 카드</h3>
      <button
        onClick={loadUser}
        className="mb-4 px-4 py-2 bg-blue-500 text-primary rounded hover:bg-blue-600"
      >
        프로필 로드
      </button>

      <SectionLoader
        sectionKey="userProfile"
        skeleton={
          <div className="text-center">
            <SkeletonAvatar size="LARGE" className="mx-auto mb-4" />
            <Skeleton className="w-3/4 h-6 mx-auto mb-2" variant="text" />
            <Skeleton className="w-1/2 h-4 mx-auto mb-4" variant="text" />
            <SkeletonText lines={3} className="mb-4" />
            <div className="flex justify-center space-x-6">
              <div className="text-center">
                <Skeleton className="w-8 h-6 mx-auto mb-1" variant="text" />
                <Skeleton className="w-12 h-3" variant="text" />
              </div>
              <div className="text-center">
                <Skeleton className="w-8 h-6 mx-auto mb-1" variant="text" />
                <Skeleton className="w-12 h-3" variant="text" />
              </div>
              <div className="text-center">
                <Skeleton className="w-8 h-6 mx-auto mb-1" variant="text" />
                <Skeleton className="w-12 h-3" variant="text" />
              </div>
            </div>
          </div>
        }
      >
        {user && (
          <div className="text-center">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-20 h-20 rounded-full mx-auto mb-4"
            />
            <h4 className="text-xl font-semibold mb-1">{user.name}</h4>
            <p className="text-primary mb-4">{user.role}</p>
            <p className="text-primary mb-4">{user.bio}</p>
            <div className="flex justify-center space-x-6">
              <div className="text-center">
                <div className="font-semibold">{user.stats.posts}</div>
                <div className="text-sm text-primary">게시물</div>
              </div>
              <div className="text-center">
                <div className="font-semibold">{user.stats.followers}</div>
                <div className="text-sm text-primary">팔로워</div>
              </div>
              <div className="text-center">
                <div className="font-semibold">{user.stats.following}</div>
                <div className="text-sm text-primary">팔로잉</div>
              </div>
            </div>
          </div>
        )}
      </SectionLoader>
    </div>
  );
};

// 2. 블로그 포스트 목록 예시
const BlogPostList = () => {
  const { setLoading } = useLoading();
  const [posts, setPosts] = useState<
    {
      id: number;
      title: string;
      excerpt: string;
      author: string;
      date: string;
      readTime: string;
      image: string;
    }[]
  >([]);

  const loadPosts = () => {
    setLoading('blogPosts', true);
    setTimeout(() => {
      setPosts([
        {
          id: 1,
          title: 'React 18의 새로운 기능들',
          excerpt:
            'React 18에서 도입된 Concurrent Features와 자동 배치에 대해 알아보겠습니다.',
          author: '김개발',
          date: '2024-01-15',
          readTime: '5분',
          image: 'https://picsum.photos/300/200?random=1',
        },
        {
          id: 2,
          title: 'TypeScript로 더 안전한 코드 작성하기',
          excerpt:
            'TypeScript의 고급 타입 시스템을 활용하여 런타임 오류를 줄이는 방법을 소개합니다.',
          author: '박타입',
          date: '2024-01-12',
          readTime: '7분',
          image: 'https://picsum.photos/300/200?random=2',
        },
        {
          id: 3,
          title: 'Next.js 14 App Router 완벽 가이드',
          excerpt:
            'Next.js 14의 새로운 App Router를 사용하여 현대적인 웹 애플리케이션을 구축하는 방법을 알아보겠습니다.',
          author: '이넥스트',
          date: '2024-01-10',
          readTime: '10분',
          image: 'https://picsum.photos/300/200?random=3',
        },
      ]);
      setLoading('blogPosts', false);
    }, 2500);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4">블로그 포스트 목록</h3>
      <button
        onClick={loadPosts}
        className="mb-4 px-4 py-2 bg-green-500 text-primary rounded hover:bg-green-600"
      >
        포스트 로드
      </button>

      <SectionLoader
        sectionKey="blogPosts"
        skeleton={
          <div className="space-y-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="flex gap-4">
                <Skeleton
                  className="w-32 h-24 flex-shrink-0"
                  variant="rectangular"
                />
                <div className="flex-1">
                  <Skeleton className="w-3/4 h-6 mb-2" variant="text" />
                  <SkeletonText lines={2} className="mb-3" />
                  <div className="flex items-center gap-4">
                    <SkeletonAvatar size="SMALL" />
                    <Skeleton className="w-20 h-4" variant="text" />
                    <Skeleton className="w-16 h-4" variant="text" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        }
      >
        <div className="space-y-6">
          {posts.map(post => (
            <article
              key={post.id}
              className="flex gap-4 hover:bg-gray-50 p-2 rounded"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-32 h-24 object-cover rounded flex-shrink-0"
              />
              <div className="flex-1">
                <h4 className="text-lg font-semibold mb-2">{post.title}</h4>
                <p className="text-primary mb-3">{post.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <SkeletonAvatar size="SMALL" />
                    <span>{post.author}</span>
                  </div>
                  <span>{post.date}</span>
                  <span>{post.readTime} 읽기</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionLoader>
    </div>
  );
};

// 3. 대시보드 통계 카드 예시
const DashboardStats = () => {
  const { setLoading } = useLoading();
  const [stats, setStats] = useState<
    {
      title: string;
      value: string;
      change: string;
      trend: 'up' | 'down';
    }[]
  >([]);

  const loadStats = () => {
    setLoading('dashboardStats', true);
    setTimeout(() => {
      setStats([
        { title: '총 사용자', value: '12,345', change: '+12%', trend: 'up' },
        {
          title: '월간 매출',
          value: '₩45,678,900',
          change: '+8%',
          trend: 'up',
        },
        { title: '주문 수', value: '1,234', change: '-3%', trend: 'down' },
        { title: '전환율', value: '3.2%', change: '+0.5%', trend: 'up' },
      ]);
      setLoading('dashboardStats', false);
    }, 1800);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4">대시보드 통계</h3>
      <button
        onClick={loadStats}
        className="mb-4 px-4 py-2 bg-purple-500 text-primary rounded hover:bg-purple-600"
      >
        통계 로드
      </button>

      <SectionLoader
        sectionKey="dashboardStats"
        skeleton={
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <Skeleton className="w-20 h-4 mb-2" variant="text" />
                <Skeleton className="w-24 h-8 mb-2" variant="text" />
                <Skeleton className="w-16 h-3" variant="text" />
              </div>
            ))}
          </div>
        }
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="p-4 border rounded-lg">
              <h4 className="text-sm text-primary mb-1">{stat.title}</h4>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div
                className={`text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}
              >
                {stat.change} 이전 달 대비
              </div>
            </div>
          ))}
        </div>
      </SectionLoader>
    </div>
  );
};

// 4. 상품 갤러리 예시
const ProductGallery = () => {
  const { setLoading } = useLoading();
  const [products, setProducts] = useState<
    {
      id: number;
      name: string;
      price: string;
      image: string;
    }[]
  >([]);

  const loadProducts = () => {
    setLoading('products', true);
    setTimeout(() => {
      setProducts([
        {
          id: 1,
          name: '무선 이어폰',
          price: '₩89,000',
          image: 'https://picsum.photos/200/200?random=1',
        },
        {
          id: 2,
          name: '스마트워치',
          price: '₩299,000',
          image: 'https://picsum.photos/200/200?random=2',
        },
        {
          id: 3,
          name: '블루투스 스피커',
          price: '₩149,000',
          image: 'https://picsum.photos/200/200?random=3',
        },
        {
          id: 4,
          name: '무선 충전기',
          price: '₩39,000',
          image: 'https://picsum.photos/200/200?random=4',
        },
        {
          id: 5,
          name: '케이스',
          price: '₩19,000',
          image: 'https://picsum.photos/200/200?random=5',
        },
        {
          id: 6,
          name: '보조배터리',
          price: '₩59,000',
          image: 'https://picsum.photos/200/200?random=6',
        },
      ]);
      setLoading('products', false);
    }, 2200);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4">상품 갤러리</h3>
      <button
        onClick={loadProducts}
        className="mb-4 px-4 py-2 bg-orange-500 text-primary rounded hover:bg-orange-600"
      >
        상품 로드
      </button>

      <SectionLoader
        sectionKey="products"
        skeleton={<SkeletonImageGrid rows={2} columns={3} />}
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {products.map(product => (
            <div
              key={product.id}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full aspect-square object-cover rounded mb-3"
              />
              <h4 className="font-semibold mb-1">{product.name}</h4>
              <p className="text-lg font-bold text-blue-600">{product.price}</p>
            </div>
          ))}
        </div>
      </SectionLoader>
    </div>
  );
};

// 5. 댓글 목록 예시
const CommentList = () => {
  const { setLoading } = useLoading();
  const [comments, setComments] = useState<
    {
      id: number;
      author: string;
      avatar: string;
      content: string;
      time: string;
      likes: number;
    }[]
  >([]);

  const loadComments = () => {
    setLoading('comments', true);
    setTimeout(() => {
      setComments([
        {
          id: 1,
          author: '김댓글',
          avatar: 'https://picsum.photos/40/40?random=1',
          content: '정말 유용한 정보네요! 감사합니다.',
          time: '2시간 전',
          likes: 12,
        },
        {
          id: 2,
          author: '박좋아요',
          avatar: 'https://picsum.photos/40/40?random=2',
          content: '이런 내용을 찾고 있었어요. 도움이 많이 되었습니다.',
          time: '4시간 전',
          likes: 8,
        },
        {
          id: 3,
          author: '이감사',
          avatar: 'https://picsum.photos/40/40?random=3',
          content: '실제 프로젝트에 바로 적용해볼 수 있을 것 같아요.',
          time: '6시간 전',
          likes: 15,
        },
      ]);
      setLoading('comments', false);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4">댓글 목록</h3>
      <button
        onClick={loadComments}
        className="mb-4 px-4 py-2 bg-indigo-500 text-primary rounded hover:bg-indigo-600"
      >
        댓글 로드
      </button>

      <SectionLoader
        sectionKey="comments"
        skeleton={<SkeletonList items={3} />}
      >
        <div className="space-y-4">
          {comments.map(comment => (
            <div key={comment.id} className="flex gap-3">
              <img
                src={comment.avatar}
                alt={comment.author}
                className="w-10 h-10 rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold">{comment.author}</span>
                  <span className="text-sm text-gray-500">{comment.time}</span>
                </div>
                <p className="text-primary mb-2">{comment.content}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <button className="hover:text-red-500">
                    👍 {comment.likes}
                  </button>
                  <button className="hover:text-blue-500">답글</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionLoader>
    </div>
  );
};

// 6. 간단한 로딩 예시 (LoadingWrapper 사용)
const SimpleLoadingExample = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<string>('');

  const loadData = () => {
    setIsLoading(true);
    setTimeout(() => {
      setData('로딩이 완료되었습니다! 이제 실제 데이터를 볼 수 있습니다.');
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4">간단한 로딩 예시</h3>
      <button
        onClick={loadData}
        className="mb-4 px-4 py-2 bg-red-500 text-primary rounded hover:bg-red-600"
      >
        데이터 로드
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
        <div className="p-4 bg-gray-50 rounded">
          <p className="text-primary">{data}</p>
        </div>
      </LoadingWrapper>
    </div>
  );
};

// 메인 컴포넌트
const SkeletonExamplesContent = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-primary mb-8 text-center">
          스켈레톤 UI 적용 예시
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <UserProfileCard />
          <BlogPostList />
          <DashboardStats />
          <ProductGallery />
          <CommentList />
          <SimpleLoadingExample />
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">사용법 가이드</h2>
          <div className="text-primary space-y-2">
            <p>
              • <strong>SectionLoader</strong>: 각 섹션별로 독립적인 로딩 상태
              관리
            </p>
            <p>
              • <strong>LoadingWrapper</strong>: 간단한 로딩 상태 관리
            </p>
            <p>
              • <strong>커스텀 스켈레톤</strong>: 실제 콘텐츠와 유사한 모양으로
              스켈레톤 디자인
            </p>
            <p>
              • <strong>다양한 스켈레톤 컴포넌트</strong>: 카드, 아바타, 텍스트,
              테이블, 이미지 그리드, 리스트
            </p>
            <p>
              • <strong>애니메이션</strong>: pulse 애니메이션으로 자연스러운
              로딩 효과
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SkeletonExamples = () => {
  return (
    <LoadingProvider>
      <SkeletonExamplesContent />
    </LoadingProvider>
  );
};
