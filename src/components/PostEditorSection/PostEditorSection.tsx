'use client';

import PostEditor from '@/components/PostEditor';
import { Post, PostFormData } from '@/types';

interface PostEditorSectionProps {
  editingPost: Post | null;
  onSubmit: (data: PostFormData) => void;
  onCancel: () => void;
}

export default function PostEditorSection({
  editingPost,
  onSubmit,
  onCancel,
}: PostEditorSectionProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          {editingPost ? '포스트 수정' : '새 포스트 작성'}
        </h2>
        <button
          onClick={onCancel}
          className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
        >
          취소
        </button>
      </div>

      <PostEditor post={editingPost} onSubmit={onSubmit} onCancel={onCancel} />
    </div>
  );
}
