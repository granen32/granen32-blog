'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { useTranslations } from 'next-intl';

// 임시 데이터 (실제로는 API에서 가져올 예정)
const mockPosts = [
  {
    id: '1',
    title: 'Next.js 14의 새로운 기능들',
    excerpt:
      'Next.js 14에서 추가된 새로운 기능들과 개선사항에 대해 알아보겠습니다.',
    date: '2025-01-15',
    tags: ['Next.js', 'React', 'Web Development'],
    slug: 'nextjs-14-features',
    published: true,
  },
  {
    id: '2',
    title: 'TypeScript와 함께하는 안전한 개발',
    excerpt:
      'TypeScript를 사용하여 더 안전하고 유지보수하기 쉬운 코드를 작성하는 방법을 공유합니다.',
    date: '2025-01-10',
    tags: ['TypeScript', 'JavaScript', 'Best Practices'],
    slug: 'typescript-safe-development',
    published: true,
  },
  {
    id: '3',
    title: 'Tailwind CSS로 빠른 UI 개발하기',
    excerpt:
      'Tailwind CSS를 활용하여 빠르고 일관된 UI를 개발하는 팁과 트릭을 소개합니다.',
    date: '2025-01-05',
    tags: ['Tailwind CSS', 'CSS', 'UI/UX'],
    slug: 'tailwind-css-ui-development',
    published: true,
  },
];

export default function BlogPage() {
  const t = useTranslations('blog');
  const {
    data: posts,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['posts'],
    queryFn: () => Promise.resolve(mockPosts),
  });

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="space-y-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">{t('error')}</h1>
          <p className="text-gray-600">{t('errorMessage')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            📝 {t('title')}
          </h1>
          <p className="text-lg text-gray-600">{t('description')}</p>
        </div>

        <div className="space-y-6">
          {posts?.map(post => (
            <article
              key={post.id}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="text-gray-600 mb-3">{post.excerpt}</p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <time className="text-sm text-gray-500">
                    {format(new Date(post.date), 'yyyy년 MM월 dd일', {
                      locale: ko,
                    })}
                  </time>
                  <div className="flex space-x-2">
                    {post.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                >
                  {t('readMore')} →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {posts?.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">{t('noPosts')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
