'use client';

import { ReactNode } from 'react';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">⚙️ Admin</h1>
          <p className="text-lg text-gray-600">
            블로그 포스트를 관리하고 새로운 콘텐츠를 작성합니다.
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}
