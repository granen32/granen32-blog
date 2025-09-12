'use client';

import PostList from '@/components/PostList';
import { Post } from '@/types';

interface PostManagementProps {
  posts: Post[];
  onEdit: (post: Post) => void;
  onDelete: (id: string) => void;
  onCreateNew: () => void;
}

export default function PostManagement({
  posts,
  onEdit,
  onDelete,
  onCreateNew,
}: PostManagementProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">포스트 관리</h2>
        <button
          onClick={onCreateNew}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          새 포스트 작성
        </button>
      </div>

      <PostList posts={posts} onEdit={onEdit} onDelete={onDelete} />
    </div>
  );
}
