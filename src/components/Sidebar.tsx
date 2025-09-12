'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

export default function Sidebar() {
  const pathname = usePathname();
  const t = useTranslations('navigation');

  const menuItems = [
    { id: 'home', path: '/', icon: '🏠', title: t('home') },
    { id: 'blog', path: '/blog', icon: '📝', title: t('blog') },
    { id: 'craft', path: '/craft', icon: '🎨', title: t('craft') },
    { id: 'about', path: '/about', icon: '👋', title: t('about') },
    { id: 'test', path: '/test', icon: '🧪', title: '테스트' },
    { id: 'admin', path: '/admin', icon: '⚙️', title: t('admin') },
  ];

  return (
    <div className="w-64 h-screen bg-gray-900 text-white fixed left-0 top-0 overflow-y-auto">
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">개인 블로그</h1>
          <p className="text-gray-400 text-sm mt-2">개발자의 기록</p>
        </div>

        <nav className="space-y-2">
          {menuItems.map(item => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.id}
                href={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.title}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-8">
          <LanguageSwitcher />
        </div>
      </div>

      <div className="absolute bottom-6 left-6 right-6">
        <div className="text-center text-gray-400 text-sm">
          <p>© 2025 개인 블로그</p>
          <p className="mt-1">Built with Next.js</p>
        </div>
      </div>
    </div>
  );
}
