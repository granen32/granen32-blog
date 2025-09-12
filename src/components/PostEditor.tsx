'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

import { Post, PostFormData } from '@/types';

// Toast UI 에디터를 동적으로 import (SSR 문제 방지)
const ToastEditor = dynamic(
  () => import('@toast-ui/react-editor').then(mod => mod.Editor),
  {
    ssr: false,
    loading: () => (
      <div className="h-96 bg-gray-100 rounded flex items-center justify-center">
        에디터 로딩 중...
      </div>
    ),
  }
);

interface PostEditorProps {
  post?: Post | null;
  onSubmit: (data: PostFormData) => void;
  onCancel: () => void;
}

export default function PostEditor({
  post,
  onSubmit,
  onCancel,
}: PostEditorProps) {
  const [title, setTitle] = useState(post?.title || '');
  const [content, setContent] = useState(post?.content || '');
  const [tags, setTags] = useState(post?.tags.join(', ') || '');
  const [published, setPublished] = useState(post?.published || false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setContent(post.content);
      setTags(post.tags.join(', '));
      setPublished(post.published);
    }
  }, [post]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('제목을 입력해주세요.');
      return;
    }

    if (!content.trim()) {
      alert('내용을 입력해주세요.');
      return;
    }

    setIsSubmitting(true);

    try {
      const postData: PostFormData = {
        title: title.trim(),
        content: content.trim(),
        tags: tags
          .split(',')
          .map(tag => tag.trim())
          .filter(tag => tag.length > 0),
        published,
      };

      await onSubmit(postData);
    } catch (error) {
      console.error('포스트 저장 중 오류:', error);
      alert('포스트 저장 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContentChange = (value: string) => {
    setContent(value);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              제목 *
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="포스트 제목을 입력하세요"
              required
            />
          </div>

          <div>
            <label
              htmlFor="published"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              발행 상태
            </label>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="published"
                checked={published}
                onChange={e => setPublished(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="published" className="ml-2 text-sm text-gray-700">
                {published ? '발행' : '임시저장'}
              </label>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <label
            htmlFor="tags"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            태그
          </label>
          <input
            type="text"
            id="tags"
            value={tags}
            onChange={e => setTags(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="태그를 쉼표로 구분하여 입력하세요 (예: React, Next.js, TypeScript)"
          />
          <p className="mt-1 text-sm text-gray-500">
            태그는 쉼표(,)로 구분하여 입력하세요
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          내용 *
        </label>
        <div className="border border-gray-300 rounded-md">
          <ToastEditor
            initialValue={content}
            onChange={handleContentChange}
            height="500px"
            initialEditType="markdown"
            useCommandShortcut={true}
            language="ko_KR"
            previewStyle="vertical"
            hideModeSwitch={false}
            toolbarItems={[
              ['heading', 'bold', 'italic', 'strike'],
              ['hr', 'quote'],
              ['ul', 'ol', 'task', 'indent', 'outdent'],
              ['table', 'image', 'link'],
              ['code', 'codeblock'],
              ['scrollSync'],
            ]}
          />
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          취소
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? '저장 중...' : post ? '수정' : '저장'}
        </button>
      </div>
    </form>
  );
}
