'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import PostEditor from '@/components/PostEditor';
import PostList from '@/components/PostList';
import { Post, PostFormData } from '@/types';

// 임시 데이터 (실제로는 API에서 가져올 예정)
const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Next.js 14의 새로운 기능들',
    content:
      '# Next.js 14의 새로운 기능들\n\nNext.js 14에서 추가된 새로운 기능들과 개선사항에 대해 알아보겠습니다.',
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
    content:
      '# TypeScript와 함께하는 안전한 개발\n\nTypeScript를 사용하여 더 안전하고 유지보수하기 쉬운 코드를 작성하는 방법을 공유합니다.',
    excerpt:
      'TypeScript를 사용하여 더 안전하고 유지보수하기 쉬운 코드를 작성하는 방법을 공유합니다.',
    date: '2025-01-10',
    tags: ['TypeScript', 'JavaScript', 'Best Practices'],
    slug: 'typescript-safe-development',
    published: true,
  },
];

export default function AdminPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const queryClient = useQueryClient();

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['admin-posts'],
    queryFn: () => Promise.resolve(mockPosts),
  });

  const createPostMutation = useMutation({
    mutationFn: (postData: PostFormData) => {
      const newPost: Post = {
        id: Date.now().toString(),
        ...postData,
        date: new Date().toISOString().split('T')[0],
        slug: postData.title
          .toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^a-z0-9-]/g, ''),
        excerpt: postData.content.substring(0, 150) + '...',
      };
      return Promise.resolve(newPost);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-posts'] });
      setIsEditing(false);
      setEditingPost(null);
    },
  });

  const updatePostMutation = useMutation({
    mutationFn: ({ id, postData }: { id: string; postData: Partial<Post> }) => {
      return Promise.resolve({ id, ...postData });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-posts'] });
      setIsEditing(false);
      setEditingPost(null);
    },
  });

  const deletePostMutation = useMutation({
    mutationFn: (id: string) => Promise.resolve(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-posts'] });
    },
  });

  const handleCreatePost = (postData: PostFormData) => {
    createPostMutation.mutate(postData);
  };

  const handleUpdatePost = (id: string, postData: Partial<Post>) => {
    updatePostMutation.mutate({ id, postData });
  };

  const handleDeletePost = (id: string) => {
    if (confirm('정말로 이 포스트를 삭제하시겠습니까?')) {
      deletePostMutation.mutate(id);
    }
  };

  const handleEditPost = (post: Post) => {
    setEditingPost(post);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingPost(null);
  };

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="h-64 bg-gray-200 rounded mb-8"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">⚙️ Admin</h1>
          <p className="text-lg text-gray-600">
            블로그 포스트를 관리하고 새로운 콘텐츠를 작성합니다.
          </p>
        </div>

        {!isEditing ? (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">포스트 관리</h2>
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                새 포스트 작성
              </button>
            </div>

            <PostList
              posts={posts}
              onEdit={handleEditPost}
              onDelete={handleDeletePost}
            />
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingPost ? '포스트 수정' : '새 포스트 작성'}
              </h2>
              <button
                onClick={handleCancelEdit}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                취소
              </button>
            </div>

            <PostEditor
              post={editingPost}
              onSubmit={
                editingPost
                  ? (data: PostFormData) =>
                      handleUpdatePost(editingPost.id, data)
                  : handleCreatePost
              }
              onCancel={handleCancelEdit}
            />
          </div>
        )}
      </div>
    </div>
  );
}
