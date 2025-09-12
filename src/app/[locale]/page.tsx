import { useTranslations } from 'next-intl';

import Sidebar from '@/components/Sidebar';

export default function Home() {
  const t = useTranslations('navigation');

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 flex-1 min-h-screen bg-gray-50">
        <div className="p-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                안녕하세요! 👋
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                개발자의 기록과 생각을 담은 개인 블로그에 오신 것을 환영합니다.
              </p>
              <div className="flex justify-center space-x-4">
                <a
                  href="/blog"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  블로그 보기
                </a>
                <a
                  href="/about"
                  className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  소개 보기
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  📝 최근 포스트
                </h2>
                <p className="text-gray-600">
                  개발하면서 배운 것들과 새로운 기술에 대한 생각을 정리합니다.
                </p>
                <a
                  href="/blog"
                  className="text-blue-600 hover:underline mt-4 inline-block"
                >
                  더 보기 →
                </a>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  🎨 프로젝트
                </h2>
                <p className="text-gray-600">
                  개인적으로 진행한 프로젝트들과 그 과정에서의 경험을
                  공유합니다.
                </p>
                <a
                  href="/craft"
                  className="text-blue-600 hover:underline mt-4 inline-block"
                >
                  더 보기 →
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                기술 스택
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-4xl mb-2">⚛️</div>
                  <h3 className="font-semibold text-gray-900">React</h3>
                  <p className="text-sm text-gray-600">사용자 인터페이스</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-2">🚀</div>
                  <h3 className="font-semibold text-gray-900">Next.js</h3>
                  <p className="text-sm text-gray-600">풀스택 프레임워크</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-2">🎨</div>
                  <h3 className="font-semibold text-gray-900">Tailwind CSS</h3>
                  <p className="text-sm text-gray-600">스타일링</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-2">📊</div>
                  <h3 className="font-semibold text-gray-900">TypeScript</h3>
                  <p className="text-sm text-gray-600">타입 안정성</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
